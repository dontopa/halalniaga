import { useCallback, useId, useRef, useState, type ReactNode } from 'react';
import { ImagePlus, ListPlus, MapPin, Pencil, Plus, Save, Trash2 } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardHeader,
  Field,
  Input,
  Modal,
  Select,
  Textarea,
} from '@/components/ui';
import {
  AREAS,
  createShop,
  DEFAULT_SHOP_IMAGE,
  parseCoords,
  parseShops,
  placeFields,
  type Area,
  type ShopContent,
} from '@/domain/places';
import { useT } from '@/i18n';
import { fileToLogo } from '@/lib/image';
import { supplierImage } from '@/lib/images';

/** Resolves to an error message, or null once saved. */
type SaveShops = (next: ShopContent[]) => Promise<string | null>;

const MAX_UPLOAD = 10 * 1024 * 1024;

const shopImage = (shop: ShopContent) =>
  shop.image || supplierImage(shop.categories ?? []);

const fileSize = (bytes: number) =>
  bytes >= 1024 * 1024
    ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;

const toDateInput = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

const expiryOf = (shop?: ShopContent) => {
  if (shop?.validUntil) return shop.validUntil;
  if (shop?.validInDays == null) return '';
  return toDateInput(new Date(Date.now() + shop.validInDays * 86_400_000));
};

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="border-t border-line-soft pt-5">
    <h3 className="mb-4 text-[13px] font-semibold text-ink">{title}</h3>
    <div className="grid gap-4 sm:grid-cols-2">{children}</div>
  </section>
);

const FormError = ({ text }: { text: string }) =>
  text ? (
    <p
      role="alert"
      className="rounded-xl border border-danger/20 bg-danger-soft px-3.5 py-2.5 text-[12px] text-danger"
    >
      {text}
    </p>
  ) : null;

const LogoField = ({
  value,
  onChange,
}: {
  value: string;
  onChange: (image: string) => void;
}) => {
  const t = useT();
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const pick = async (file: File | undefined) => {
    if (!file) return;
    setNote('');
    setError('');
    if (file.size > MAX_UPLOAD) {
      setError(t('This file is over 10 MB. Choose a smaller picture.'));
      return;
    }
    setBusy(true);
    try {
      const { image, sourceSize } = await fileToLogo(file);
      onChange(image);
      setNote(
        sourceSize < 256
          ? t('This picture is smaller than 256 px and may look blurry.')
          : t('Ready: {before} compressed to {after}.', {
              before: fileSize(file.size),
              after: fileSize(image.length * 0.75),
            }),
      );
    } catch {
      setError(t('Could not read this picture. Use a JPG, PNG or WebP file.'));
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="rounded-2xl border border-dashed border-forest-600/50 bg-paper p-4">
      <p className="text-[13px] font-semibold text-ink">{t('Shop logo or photo')}</p>
      <div className="mt-3 flex items-start gap-4">
        <img
          src={value}
          alt=""
          className="h-20 w-20 shrink-0 rounded-2xl border border-line bg-white object-cover sm:h-24 sm:w-24"
        />
        <div className="min-w-0 flex-1">
          <ul className="list-disc space-y-0.5 pl-4 text-[12px] leading-relaxed text-ink-2">
            <li>{t('JPG, PNG or WebP, up to 10 MB')}</li>
            <li>{t('Best: square (1:1), at least 256 × 256 px')}</li>
            <li>{t('Large pictures are resized and compressed automatically')}</li>
          </ul>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label={t('Shop logo or photo')}
            className="hidden"
            onChange={(event) => void pick(event.target.files?.[0])}
          />
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={busy}
              onClick={() => inputRef.current?.click()}
            >
              <ImagePlus className="h-3.5 w-3.5" />
              {busy
                ? t('Processing picture…')
                : value === DEFAULT_SHOP_IMAGE
                  ? t('Choose picture')
                  : t('Change picture')}
            </Button>
            {value !== DEFAULT_SHOP_IMAGE && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  onChange(DEFAULT_SHOP_IMAGE);
                  setNote('');
                  setError('');
                }}
              >
                {t('Use standard icon')}
              </Button>
            )}
          </div>
        </div>
      </div>
      <p role="status" className="mt-3 text-[12px] font-medium text-forest-700 empty:hidden">
        {note}
      </p>
      <p role="alert" className="mt-3 text-[12px] font-medium text-danger empty:hidden">
        {error}
      </p>
    </div>
  );
};

/** The same form adds a shop and edits one. */
const ShopForm = ({
  shop,
  shops,
  removable,
  saving,
  onSave,
  onClose,
}: {
  shop?: ShopContent;
  shops: ShopContent[];
  removable: boolean;
  saving: boolean;
  onSave: SaveShops;
  onClose: () => void;
}) => {
  const t = useT();
  const formId = useId();
  const dirty = useRef(false);
  const initialCoords = shop?.lat != null ? `${shop.lat}, ${shop.lng}` : '';
  const [initialExpiry] = useState(() => expiryOf(shop));
  const [values, setValues] = useState({
    name: shop?.name ?? '',
    coords: initialCoords,
    area: (shop?.area ?? '') as Area | '',
    address: shop?.address ?? '',
    image: shop ? shopImage(shop) : DEFAULT_SHOP_IMAGE,
    certificateNo: shop?.certificateNo ?? '',
    expiry: initialExpiry,
    tags: (shop?.tags ?? []).join(', '),
  });
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState('');

  const set = (patch: Partial<typeof values>) => {
    dirty.current = true;
    setValues((current) => ({ ...current, ...patch }));
  };

  const close = useCallback(() => {
    if (!dirty.current || window.confirm(t('Discard your changes?'))) onClose();
  }, [onClose, t]);

  const coords = parseCoords(values.coords);
  const place = coords && placeFields(coords);
  const nameError = values.name.trim() ? '' : 'Enter the shop name.';
  let coordsError = '';
  if (!coords) {
    if (values.coords.trim()) {
      coordsError =
        'Those coordinates are not in Sabah. Copy them again from Google Maps.';
    } else if (!shop || initialCoords) {
      // A shop already listed without a pin may stay that way for now.
      coordsError = 'Enter the coordinates.';
    }
  }

  const publish = async (next: ShopContent[]) => {
    setError('');
    const failed = await onSave(next);
    if (failed) setError(failed);
    else onClose();
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    setChecked(true);
    if (nameError || coordsError) return;
    const name = values.name.trim();
    const base =
      shop ?? createShop(name, coords!, shops.map((item) => item.id));
    const moved = values.coords.trim() !== initialCoords;
    const area = values.area || base.area;
    const record: ShopContent = {
      ...base,
      name,
      shortName: name === base.name ? base.shortName : name.slice(0, 28),
      ...(place && moved ? place : {}),
      area,
      address: values.address.trim() || `${area}, Sabah`,
      image: values.image,
      certificateNo: values.certificateNo.trim() || null,
      tags: values.tags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
      ...(values.expiry !== initialExpiry
        ? { validUntil: values.expiry || null, validInDays: null }
        : {}),
    };
    void publish(
      shop
        ? shops.map((item) => (item.id === shop.id ? record : item))
        : [...shops, record],
    );
  };

  return (
    <Modal
      open
      onClose={close}
      size="lg"
      title={shop ? t('Edit shop') : t('Add shop')}
      footer={
        <>
          {shop && removable && (
            <Button
              type="button"
              variant="ghost"
              className="mr-auto text-danger"
              disabled={saving}
              onClick={() => {
                if (
                  window.confirm(
                    t('Remove {name} from the shop list?', { name: shop.name }),
                  )
                ) {
                  void publish(shops.filter((item) => item.id !== shop.id));
                }
              }}
            >
              <Trash2 className="h-4 w-4" /> {t('Remove shop')}
            </Button>
          )}
          <Button type="button" variant="secondary" onClick={close}>
            {t('Cancel')}
          </Button>
          <Button type="submit" form={formId} disabled={saving}>
            <Save className="h-4 w-4" />
            {saving ? t('Saving…') : t('Save and publish')}
          </Button>
        </>
      }
    >
      <form id={formId} onSubmit={submit} noValidate className="space-y-5">
        <LogoField value={values.image} onChange={(image) => set({ image })} />

        <Section title={t('Shop details')}>
          <Field
            label="Shop name"
            htmlFor={`${formId}-name`}
            error={checked ? nameError : ''}
            className="sm:col-span-2"
          >
            <Input
              id={`${formId}-name`}
              value={values.name}
              onChange={(event) => set({ name: event.target.value })}
              placeholder={t('e.g. Kedai Ayam Acen')}
            />
          </Field>
          <Field
            label="Coordinates (from Google Maps)"
            htmlFor={`${formId}-coords`}
            error={checked || values.coords.length > 12 ? coordsError : ''}
            hint={
              place
                ? t('Found: {area}, {distance} km from the stall.', {
                    area: place.area,
                    distance: place.distanceKm,
                  })
                : 'In Google Maps, right-click the shop and click the numbers to copy them.'
            }
            className="sm:col-span-2"
          >
            <Input
              id={`${formId}-coords`}
              value={values.coords}
              onChange={(event) => {
                const found = parseCoords(event.target.value);
                set({
                  coords: event.target.value,
                  ...(found ? { area: placeFields(found).area } : {}),
                });
              }}
              placeholder="5.9804, 116.0735"
            />
          </Field>
          <Field
            label="Area"
            htmlFor={`${formId}-area`}
            hint="Filled in from the coordinates; change it if needed."
          >
            <Select
              id={`${formId}-area`}
              value={values.area}
              onChange={(event) => set({ area: event.target.value as Area })}
            >
              {!values.area && <option value="">—</option>}
              {AREAS.map((area) => (
                <option key={area}>{area}</option>
              ))}
            </Select>
          </Field>
          <Field label="Address" htmlFor={`${formId}-address`}>
            <Input
              id={`${formId}-address`}
              value={values.address}
              onChange={(event) => set({ address: event.target.value })}
              placeholder={t('e.g. Lot 12, Jalan Tuaran')}
            />
          </Field>
        </Section>

        <Section title={t('Halal certificate and tags (optional)')}>
          <Field
            label="Certificate no."
            htmlFor={`${formId}-cert`}
            hint="Leave blank if there is no certificate."
          >
            <Input
              id={`${formId}-cert`}
              value={values.certificateNo}
              onChange={(event) => set({ certificateNo: event.target.value })}
            />
          </Field>
          <Field label="Certificate valid until" htmlFor={`${formId}-expiry`}>
            <Input
              id={`${formId}-expiry`}
              type="date"
              value={values.expiry}
              onChange={(event) => set({ expiry: event.target.value })}
            />
          </Field>
          <Field
            label="Tags"
            htmlFor={`${formId}-tags`}
            hint="Separate with commas, e.g. Fresh daily, Wholesale"
            className="sm:col-span-2"
          >
            <Input
              id={`${formId}-tags`}
              value={values.tags}
              onChange={(event) => set({ tags: event.target.value })}
            />
          </Field>
        </Section>

        <FormError text={error} />
      </form>
    </Modal>
  );
};

const PasteShops = ({
  shops,
  saving,
  onSave,
  onClose,
}: {
  shops: ShopContent[];
  saving: boolean;
  onSave: SaveShops;
  onClose: () => void;
}) => {
  const t = useT();
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const parsed = parseShops(text, shops.map((shop) => shop.id));

  return (
    <Modal
      open
      onClose={onClose}
      size="lg"
      title={t('Paste many shops')}
      description={t(
        'One shop per line: name, then coordinates. Add logos afterwards with Edit.',
      )}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            {t('Cancel')}
          </Button>
          <Button
            disabled={saving || !parsed.shops.length || parsed.invalid.length > 0}
            onClick={async () => {
              const failed = await onSave([...shops, ...parsed.shops]);
              if (failed) setError(failed);
              else onClose();
            }}
          >
            <Save className="h-4 w-4" />
            {saving ? t('Saving…') : t('Save and publish')}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <Textarea
          aria-label={t('Shop list')}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder={'Kedai Ayam Ali 5.9804, 116.0735\nKedai Ayam Abu 6.1797, 116.2311'}
          rows={7}
        />
        {parsed.invalid.length > 0 && (
          <div className="rounded-xl border border-danger/20 bg-danger-soft px-3.5 py-2.5 text-[12px] text-danger">
            <p className="font-medium">
              {t('{count} lines could not be read. Fix or delete them:', {
                count: parsed.invalid.length,
              })}
            </p>
            <ul className="mt-1 list-disc pl-4">
              {parsed.invalid.map((line, index) => (
                <li key={index} className="break-words">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        )}
        {parsed.shops.length > 0 && (
          <div className="text-[12px] text-ink-2">
            <p className="font-medium text-forest-700">
              {t('{count} shops ready to add', { count: parsed.shops.length })}
            </p>
            <ul className="mt-1 space-y-0.5">
              {parsed.shops.map((shop) => (
                <li key={shop.id}>
                  {shop.name} <span className="text-ink-3">· {shop.area}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <FormError text={error} />
      </div>
    </Modal>
  );
};

export const AdminShops = ({
  shops,
  products,
  saving,
  onSave,
}: {
  shops: ShopContent[];
  products: Array<{ supplierId: string }>;
  saving: boolean;
  onSave: SaveShops;
}) => {
  const t = useT();
  const [query, setQuery] = useState('');
  const [dialog, setDialog] = useState<'new' | 'paste' | ShopContent | null>(null);
  const close = useCallback(() => setDialog(null), []);

  const text = query.trim().toLowerCase();
  const visible = shops.filter((shop) =>
    `${shop.name} ${shop.area}`.toLowerCase().includes(text),
  );

  return (
    <Card className="mt-4">
      <CardHeader
        title={t('Shops on the map')}
        description={t('Add a shop or edit one. Each save publishes to the live site.')}
        action={<Badge tone="neutral">{shops.length}</Badge>}
      />
      <div className="flex flex-col gap-3 border-b border-line-soft p-4 sm:flex-row sm:items-center">
        <Input
          aria-label={t('Search shops…')}
          placeholder={t('Search shops…')}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="sm:flex-1"
        />
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => setDialog('new')}>
            <Plus className="h-4 w-4" /> {t('Add shop')}
          </Button>
          <Button variant="secondary" onClick={() => setDialog('paste')}>
            <ListPlus className="h-4 w-4" /> {t('Paste many shops')}
          </Button>
        </div>
      </div>
      <ul className="divide-y divide-line-soft">
        {visible.map((shop) => (
          <li key={shop.id} className="flex items-center gap-3 px-4 py-3">
            <img
              src={shopImage(shop)}
              alt=""
              className="h-11 w-11 shrink-0 rounded-xl border border-line bg-white object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium text-ink">{shop.name}</p>
              <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[11.5px] text-ink-3">
                <span>{shop.area}</span>
                {shop.lat == null && (
                  <span className="inline-flex items-center gap-1 font-medium text-danger">
                    <MapPin className="h-3 w-3" /> {t('No map pin')}
                  </span>
                )}
              </p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              aria-label={`${t('Edit')} ${shop.name}`}
              onClick={() => setDialog(shop)}
            >
              <Pencil className="h-3.5 w-3.5" /> {t('Edit')}
            </Button>
          </li>
        ))}
        {visible.length === 0 && (
          <li className="px-4 py-6 text-center text-[12px] text-ink-3">
            {t('No shop matches this search.')}
          </li>
        )}
      </ul>

      {dialog === 'paste' ? (
        <PasteShops shops={shops} saving={saving} onSave={onSave} onClose={close} />
      ) : dialog ? (
        <ShopForm
          shop={dialog === 'new' ? undefined : dialog}
          shops={shops}
          removable={
            dialog !== 'new' &&
            !products.some((product) => product.supplierId === dialog.id)
          }
          saving={saving}
          onSave={onSave}
          onClose={close}
        />
      ) : null}
    </Card>
  );
};
