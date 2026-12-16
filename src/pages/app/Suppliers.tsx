import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  Check,
  MapPin,
  Package,
  PackagePlus,
  Search,
  ShieldCheck,
  Star,
  Store,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Field,
  Input,
  Modal,
  Select,
} from '@/components/ui';
import { GoodsStatusNotice, StatusBadge } from '@/components/badges';
import { PurchaseModal } from '@/components/app/PurchaseModal';
import { SupplierMap } from '@/components/app/SupplierMap';
import { PageHeader } from '@/components/app/shared';
import { daysUntil, formatDate } from '@/domain/compliance';
import { summariseGoods } from '@/domain/goods';
import { useApp } from '@/domain/store';
import type { HalalStatus, Supplier, SupplierCategory } from '@/domain/types';
import { cn } from '@/lib/cn';
import { supplierImage } from '@/lib/images';
import { useT } from '@/i18n';

const categories: Array<SupplierCategory | 'All categories'> = [
  'All categories',
  'Poultry & meat',
];

const statusFilters: Array<{ value: HalalStatus | 'all'; label: string }> = [
  { value: 'all', label: 'All statuses' },
  { value: 'verified', label: 'Verified goods' },
  { value: 'pending', label: 'Under review' },
  { value: 'unverified', label: 'Not verified' },
];

const expiryTone = (supplier: Supplier) => {
  if (!supplier.validUntil) return 'text-ink-3';
  const days = daysUntil(supplier.validUntil, new Date()) ?? 0;
  if (days < 0) return 'text-danger';
  if (days <= 30) return 'text-warn';
  return 'text-ink-3';
};

export const Suppliers = () => {
  const t = useT();
  const { state, toggleSavedSupplier } = useApp();
  const location = useLocation();
  const [query, setQuery] = useState('');
  const [area, setArea] = useState('All areas');
  const [category, setCategory] = useState<SupplierCategory | 'All categories'>(
    'All categories',
  );
  const [status, setStatus] = useState<HalalStatus | 'all'>('all');
  const [sortBy, setSortBy] = useState<'nearest' | 'rating' | 'name'>('nearest');
  const [selected, setSelected] = useState<Supplier | null>(null);
  const [mapSelectedId, setMapSelectedId] = useState<string | undefined>();
  const [purchaseOpen, setPurchaseOpen] = useState(false);
  const [purchaseSupplier, setPurchaseSupplier] = useState<string | undefined>();

  useEffect(() => {
    if (location.hash !== '#map') return;
    const timer = window.setTimeout(() => {
      document
        .getElementById('map')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  const areas = useMemo(
    () => ['All areas', ...Array.from(new Set(state.suppliers.map((s) => s.area)))],
    [state.suppliers],
  );

  const productsFor = (supplierId: string) =>
    state.products.filter((product) => product.supplierId === supplierId);

  const filtered = useMemo(() => {
    const text = query.trim().toLowerCase();
    return state.suppliers.filter((supplier) => {
      const goods = state.products.filter(
        (product) => product.supplierId === supplier.id,
      );
      const matchesQuery =
        !text ||
        supplier.name.toLowerCase().includes(text) ||
        supplier.tags.some((tag) => tag.toLowerCase().includes(text)) ||
        goods.some((product) => product.name.toLowerCase().includes(text));
      const matchesArea = area === 'All areas' || supplier.area === area;
      const matchesCategory =
        category === 'All categories' || supplier.categories.includes(category);
      const matchesStatus =
        status === 'all' ||
        goods.some((product) => product.halalStatus === status);
      return (
        matchesQuery && matchesArea && matchesCategory && matchesStatus
      );
    });
  }, [state.suppliers, state.products, query, area, category, status]);

  const sorted = useMemo(() => {
    const list = [...filtered];
    if (sortBy === 'nearest') list.sort((a, b) => a.distanceKm - b.distanceKm);
    else if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    else list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [filtered, sortBy]);

  const toggleStatus = (next: HalalStatus | 'all') => setStatus(next);

  const saved = state.suppliers.filter((supplier) =>
    state.savedSupplierIds.includes(supplier.id),
  );

  const openPurchase = (supplierId: string) => {
    setSelected(null);
    setPurchaseSupplier(supplierId);
    setPurchaseOpen(true);
  };

  const goodsTotals = summariseGoods(state.products);
  const selectedGoods = selected ? productsFor(selected.id) : [];

  return (
    <>
      <PageHeader
        eyebrow={t('Module 01 · Halal goods finder')}
        title={t('Find goods you can stand behind.')}
        description={t(
          'Search suppliers of fresh chicken, beef and mutton, then check the status of each listed item. A supplier certificate is reference only — it does not automatically cover every item the shop sells.',
        )}
        actions={
          <Button size="sm" onClick={() => { setPurchaseSupplier(undefined); setPurchaseOpen(true); }}>
            <PackagePlus className="h-3.5 w-3.5" /> {t('Record purchase')}
          </Button>
        }
      />

      <GoodsStatusNotice className="mb-4" />

      <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Listed goods', value: goodsTotals.total, tone: 'text-ink' },
          { label: 'Verified goods', value: goodsTotals.verified, tone: 'text-forest-700' },
          { label: 'Under review', value: goodsTotals.pending, tone: 'text-warn' },
          { label: 'Not verified', value: goodsTotals.unverified, tone: 'text-danger' },
        ].map((item) => (
          <Card key={item.label} className="px-4 py-3.5">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-3">
              {t(item.label)}
            </p>
            <p className={cn('mt-1 font-display text-2xl tracking-[-0.03em]', item.tone)}>
              {item.value}
            </p>
          </Card>
        ))}
      </div>

      <Card className="mb-4 p-4">
        <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-3" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t('Search goods, supplier or tag…')}
              className="pl-10"
              aria-label={t('Search goods')}
            />
          </div>
          <Field label={t('Area')} htmlFor="filter-area" className="[&>label]:sr-only">
            <Select id="filter-area" value={area} onChange={(event) => setArea(event.target.value)}>
              {areas.map((option) => (
                <option key={option}>{option === 'All areas' ? t(option) : option}</option>
              ))}
            </Select>
          </Field>
          <Field label={t('Category')} htmlFor="filter-category" className="[&>label]:sr-only">
            <Select
              id="filter-category"
              value={category}
              onChange={(event) => setCategory(event.target.value as SupplierCategory | 'All categories')}
            >
              {categories.map((option) => (
                <option key={option}>{t(option)}</option>
              ))}
            </Select>
          </Field>
          <Field label={t('Sort')} htmlFor="filter-sort" className="[&>label]:sr-only">
            <Select
              id="filter-sort"
              value={sortBy}
              onChange={(event) =>
                setSortBy(event.target.value as 'nearest' | 'rating' | 'name')
              }
            >
              <option value="nearest">{t('Nearest first')}</option>
              <option value="rating">{t('Highest rated')}</option>
              <option value="name">{t('Name A–Z')}</option>
            </Select>
          </Field>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line-soft pt-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {statusFilters.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => toggleStatus(option.value)}
                className={cn(
                  'cursor-pointer rounded-full border px-2.5 py-1 text-[10.5px] transition-colors',
                  status === option.value
                    ? 'border-forest-800 bg-forest-800 text-ivory'
                    : 'border-line bg-paper text-ink-2 hover:border-forest-200',
                )}
              >
                {t(option.label)}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-ink-3">
            <span className="font-medium text-ink">{sorted.length}</span>{' '}
            {t('of {total} suppliers', { total: state.suppliers.length })}
          </p>
        </div>
      </Card>

      <div className="mb-4">
        <SupplierMap
          suppliers={sorted}
          products={state.products}
          selectedId={mapSelectedId}
          onSelect={(supplier) => setMapSelectedId(supplier.id)}
          onClear={() => setMapSelectedId(undefined)}
          onDetails={(supplier) => setSelected(supplier)}
        />
      </div>

      {sorted.length === 0 ? (
        <EmptyState
          icon={<Store className="h-5 w-5" />}
          title={t('No suppliers match this search')}
          description={t(
            'Try a different area, category or item status. New suppliers are added to the pilot network as goods are verified.',
          )}
        />
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {sorted.map((supplier) => {
            const isSaved = state.savedSupplierIds.includes(supplier.id);
            const goods = productsFor(supplier.id);
            const counts = summariseGoods(goods);
            return (
              <Card key={supplier.id} className="flex flex-col p-5">
                <div className="flex items-start gap-3">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-line">
                    <img
                      src={supplier.image || supplierImage(supplier.categories)}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-[14px] font-semibold leading-snug text-ink">
                        {supplier.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => toggleSavedSupplier(supplier.id)}
                        className="cursor-pointer rounded-full p-1 text-ink-3 transition-colors hover:bg-sand hover:text-forest-700"
                        aria-label={
                          isSaved
                            ? t('Remove {name} from saved suppliers', { name: supplier.name })
                            : t('Save {name}', { name: supplier.name })
                        }
                      >
                        {isSaved ? (
                          <BookmarkCheck className="h-4 w-4 text-forest-700" />
                        ) : (
                          <Bookmark className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    <p className="mt-1 flex flex-wrap items-center gap-1 text-[11px] text-ink-3">
                      <MapPin className="h-3 w-3" /> {supplier.area} · {supplier.distanceKm} km
                      {supplier.distanceKm <= 5 && (
                        <span className="rounded-full border border-forest-200 bg-forest-50 px-1.5 py-0.5 text-[8.5px] text-forest-700">
                          {t('Nearby')}
                        </span>
                      )}
                    </p>
                    <div className="mt-2">
                      <Badge tone="neutral">{t('Goods supplier')}</Badge>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {supplier.categories.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-line bg-ivory px-2 py-0.5 text-[9.5px] text-ink-2"
                    >
                      {t(item)}
                    </span>
                  ))}
                  {supplier.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-forest-200 bg-forest-50 px-2 py-0.5 text-[9.5px] text-forest-800"
                    >
                      {t(tag)}
                    </span>
                  ))}
                </div>

                <div className="mt-4 rounded-xl border border-line bg-ivory/70">
                  <div className="flex items-center justify-between border-b border-line-soft px-3 py-2">
                    <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink-3">
                      {t('Listed goods')}
                    </p>
                    {goods.length > 0 && (
                      <p className="text-[9.5px] text-ink-3">
                        {t('{verified} of {total} verified', {
                          verified: counts.verified,
                          total: counts.total,
                        })}
                      </p>
                    )}
                  </div>
                  {goods.length === 0 && (
                    <p className="px-3 py-2 text-[11px] text-ink-3">
                      {t('No goods listed yet. Halal status not recorded.')}
                    </p>
                  )}
                  <ul className="divide-y divide-line-soft">
                    {goods.slice(0, 3).map((product) => (
                      <li
                        key={product.id}
                        className="flex items-center justify-between gap-2 px-3 py-2"
                      >
                        <span className="truncate text-[11px] text-ink-2">
                          {t(product.name)}
                        </span>
                        <StatusBadge status={product.halalStatus} />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3 border-t border-line-soft pt-3 text-[10.5px]">
                  <div>
                    <p className="text-ink-3">{t('Supplier certificate (reference)')}</p>
                    <p className="mt-0.5 truncate font-mono text-[9.5px] text-ink-2">
                      {supplier.certificateNo ?? t('Not on file')}
                    </p>
                  </div>
                  <div>
                    <p className="text-ink-3">{t('Certificate valid until')}</p>
                    <p className={cn('mt-0.5 font-medium', expiryTone(supplier))}>
                      {supplier.validUntil ? formatDate(supplier.validUntil) : '—'}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[10.5px] text-ink-3">
                    {supplier.reviewCount > 0 && (
                      <>
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3 w-3 fill-gold-400 text-gold-400" />
                          {supplier.rating.toFixed(1)}
                        </span>
                        <span>·</span>
                      </>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <Package className="h-3 w-3" />{' '}
                      {t('{count} goods', { count: counts.total })}
                    </span>
                  </div>
                  <div className="flex gap-1.5">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        setSelected(supplier);
                        setMapSelectedId(supplier.id);
                      }}
                    >
                      {t('Details')}
                    </Button>
                    <Button size="sm" onClick={() => openPurchase(supplier.id)}>
                      {t('Record purchase')}
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <div className="border-b border-line-soft px-5 py-4">
            <h3 className="text-[14px] font-semibold text-ink">{t('Saved suppliers')}</h3>
            <p className="mt-0.5 text-[11.5px] text-ink-3">
              {t('Your shortlist for the current menu cycle.')}
            </p>
          </div>
          <div className="divide-y divide-line-soft">
            {saved.map((supplier) => {
              const counts = summariseGoods(productsFor(supplier.id));
              return (
                <div key={supplier.id} className="flex items-center justify-between gap-3 px-5 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-[12px] font-medium text-ink">
                      {supplier.shortName}
                    </p>
                    <p className="text-[10px] text-ink-3">
                      {supplier.categories.map((item) => t(item)).join(' · ')}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10.5px] font-medium text-forest-700">
                      {t('{verified}/{total} verified', {
                        verified: counts.verified,
                        total: counts.total,
                      })}
                    </p>
                    {counts.unverified > 0 && (
                      <p className="text-[9.5px] text-danger">
                        {t('{count} not verified', { count: counts.unverified })}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
            {saved.length === 0 && (
              <p className="px-5 py-6 text-[12px] text-ink-3">
                {t('No saved suppliers yet. Use the bookmark on any supplier card.')}
              </p>
            )}
          </div>
        </Card>

        <Card className="border-warn/20 bg-warn-soft/30">
          <div className="p-5">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-warn" />
              <h3 className="text-[13px] font-semibold text-ink">
                {t('Supplier certificate watchlist')}
              </h3>
            </div>
            <p className="mt-1 text-[11.5px] leading-relaxed text-ink-2">
              {t(
                'Supplier certificates are supporting reference only. A renewal check is still needed before the date shown, but the item status is what counts at purchase.',
              )}
            </p>
            <div className="mt-4 space-y-2.5">
              {state.suppliers
                .filter((supplier) => supplier.validUntil)
                .sort(
                  (a, b) =>
                    (daysUntil(a.validUntil, new Date()) ?? 0) -
                    (daysUntil(b.validUntil, new Date()) ?? 0),
                )
                .slice(0, 3)
                .map((supplier) => {
                  const days = daysUntil(supplier.validUntil, new Date()) ?? 0;
                  return (
                    <div
                      key={supplier.id}
                      className="flex items-center justify-between gap-3 rounded-lg border border-line bg-paper px-3 py-2"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[11.5px] font-medium text-ink">
                          {supplier.shortName}
                        </p>
                        <p className="text-[9.5px] text-ink-3">
                          {supplier.certificateNo ?? t('No certificate')}
                        </p>
                      </div>
                      <Badge
                        tone={days < 0 ? 'danger' : days <= 30 ? 'warning' : 'success'}
                      >
                        {days < 0
                          ? t('{days}d overdue', { days: Math.abs(days) })
                          : t('{days}d left', { days })}
                      </Badge>
                    </div>
                  );
                })}
            </div>
          </div>
        </Card>
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.name ?? t('Goods supplier')}
        description={
          selected
            ? `${selected.address} · ${t('{distance} km away', { distance: selected.distanceKm })}`
            : undefined
        }
        size="lg"
        footer={
          selected ? (
            <>
              <Button variant="secondary" onClick={() => setSelected(null)}>
                {t('Close')}
              </Button>
              <Button onClick={() => openPurchase(selected.id)}>
                <PackagePlus className="h-4 w-4" /> {t('Record a purchase')}
              </Button>
            </>
          ) : null
        }
      >
        {selected && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="neutral">{t('Goods supplier')}</Badge>
              {selected.reviewCount > 0 && (
                <Badge tone="neutral">
                  <Star className="h-3 w-3 fill-gold-400 text-gold-400" />
                  {selected.rating.toFixed(1)} ·{' '}
                  {t('{count} reviews', { count: selected.reviewCount })}
                </Badge>
              )}
              <Badge tone="neutral">
                {selected.categories.map((item) => t(item)).join(' · ')}
              </Badge>
            </div>

            {selected.premisesNote && (
              <p className="text-[10.5px] leading-relaxed text-ink-3">
                {t(selected.premisesNote)}
              </p>
            )}

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-line bg-paper p-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-ink-3">
                  {t('Supplier certificate')}
                </p>
                <p className="mt-1 break-all font-mono text-[10px] text-ink">
                  {selected.certificateNo ?? t('Not on file')}
                </p>
              </div>
              <div className="rounded-xl border border-line bg-paper p-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-ink-3">
                  {t('Issued')}
                </p>
                <p className="mt-1 text-[11px] text-ink">
                  {formatDate(selected.issuedOn)}
                </p>
              </div>
              <div className="rounded-xl border border-line bg-paper p-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-ink-3">
                  {t('Valid until')}
                </p>
                <p className={cn('mt-1 text-[11px] font-medium', expiryTone(selected))}>
                  {formatDate(selected.validUntil)}
                </p>
              </div>
            </div>

            <div>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-[12px] font-semibold text-ink">
                  {t('Goods verification status')}
                </h4>
                <span className="text-[10px] text-ink-3">
                  {t('Status applies to the listed goods only, not the whole shop.')}
                </span>
              </div>
              <div className="overflow-hidden rounded-xl border border-line">
                <table className="w-full text-left">
                  <thead className="bg-sand/50 text-[9px] uppercase tracking-[0.12em] text-ink-3">
                    <tr>
                      <th className="px-3 py-2 font-medium">{t('Goods')}</th>
                      <th className="px-3 py-2 font-medium">{t('Unit')}</th>
                      <th className="px-3 py-2 font-medium">{t('Price')}</th>
                      <th className="px-3 py-2 font-medium">{t('Status')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedGoods.length === 0 && (
                      <tr>
                        <td colSpan={4} className="px-3 py-3 text-[11px] text-ink-3">
                          {t('No goods listed yet. Halal status not recorded.')}
                        </td>
                      </tr>
                    )}
                    {selectedGoods.map((product) => (
                      <tr key={product.id} className="border-t border-line-soft bg-paper">
                        <td className="px-3 py-2 text-[11.5px] text-ink">{t(product.name)}</td>
                        <td className="px-3 py-2 text-[10.5px] text-ink-3">{t(product.unit)}</td>
                        <td className="px-3 py-2 font-mono text-[10.5px] text-ink">
                          RM {product.price.toFixed(2)}
                        </td>
                        <td className="px-3 py-2">
                          <StatusBadge status={product.halalStatus} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {selectedGoods.some((product) => product.halalStatus !== 'verified') && (
              <div className="flex items-start gap-2 rounded-xl border border-warn/20 bg-warn-soft/60 p-3 text-[11.5px] leading-relaxed text-ink-2">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warn" />
                {t(
                  'Some listed goods are not verified yet. Purchases of those items are recorded but do not count toward your verified sourcing score.',
                )}
              </div>
            )}

            <div className="flex items-start gap-2 rounded-xl border border-line bg-sand/40 p-3 text-[10.5px] leading-relaxed text-ink-3">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-700" />
              {t(
                'Certificate details are illustrative demo data. In production this panel would query JAKIM’s public halal directory and the supplier’s own certificate record.',
              )}
            </div>
          </div>
        )}
      </Modal>

      <PurchaseModal
        open={purchaseOpen}
        onClose={() => setPurchaseOpen(false)}
        defaultSupplierId={purchaseSupplier}
      />

      <div className="mt-6 flex items-center justify-center gap-2 text-[10.5px] text-ink-3">
        <Check className="h-3.5 w-3.5" />
        {t(
          '{count} suppliers in the pilot network · item status reviewed at every purchase',
          { count: state.suppliers.length },
        )}
        <ArrowUpRight className="h-3 w-3" />
      </div>
    </>
  );
};
