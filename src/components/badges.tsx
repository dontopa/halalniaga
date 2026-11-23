import {
  BadgeCheck,
  CircleHelp,
  Clock3,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import { TIER_META, type HalalStatus, type Tier } from '@/domain/types';
import { Badge } from '@/components/ui';
import { useT } from '@/i18n';
import { cn } from '@/lib/cn';

export const TierBadge = ({
  tier,
  className,
  showLabel = true,
}: {
  tier: Tier;
  className?: string;
  showLabel?: boolean;
}) => {
  const t = useT();
  const meta = TIER_META[tier];
  const tone = tier === 'monitored' ? 'gold' : tier === 'verified' ? 'forest' : 'info';
  const Icon =
    tier === 'monitored'
      ? ShieldCheck
      : tier === 'verified'
        ? BadgeCheck
        : GraduationCap;
  return (
    <Badge tone={tone} className={cn('gap-1.5', className)}>
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {showLabel ? t(meta.short) : null}
    </Badge>
  );
};

const statusMap: Record<
  HalalStatus,
  { label: string; tone: 'success' | 'warning' | 'danger' }
> = {
  verified: { label: 'Verified goods', tone: 'success' },
  pending: { label: 'Under review', tone: 'warning' },
  unverified: { label: 'Not verified', tone: 'danger' },
};

export const StatusBadge = ({
  status,
  className,
}: {
  status: HalalStatus;
  className?: string;
}) => {
  const t = useT();
  const meta = statusMap[status];
  return (
    <Badge tone={meta.tone} dot className={className}>
      {t(meta.label)}
    </Badge>
  );
};

const statusNotes: Array<{
  status: HalalStatus;
  label: string;
  description: string;
  icon: typeof ShieldCheck;
  tone: string;
}> = [
  {
    status: 'verified',
    label: 'Verified goods',
    description: 'Goods have accepted halal verification evidence.',
    icon: ShieldCheck,
    tone: 'text-forest-700',
  },
  {
    status: 'pending',
    label: 'Under review',
    description: 'Evidence or documents are still being reviewed.',
    icon: Clock3,
    tone: 'text-warn',
  },
  {
    status: 'unverified',
    label: 'Not verified',
    description: 'There is not enough halal verification evidence.',
    icon: CircleHelp,
    tone: 'text-danger',
  },
];

/**
 * The client's standing notice: verification applies to listed goods, not to
 * the premises as a whole. Shown wherever item status is presented.
 */
export const GoodsStatusNotice = ({ className }: { className?: string }) => {
  const t = useT();
  return (
    <div
      className={cn(
        'rounded-2xl border border-forest-200 bg-forest-50/70 p-4',
        className,
      )}
    >
      <div className="flex items-start gap-2.5">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
        <div>
          <p className="text-[12.5px] font-semibold text-ink">
            {t('Goods verification status')}
          </p>
          <p className="mt-1 text-[11.5px] leading-relaxed text-ink-2">
            {t(
              'Halal verification is given for the specific goods or products obtained from a supplier, and is not recognition of the entire premises or shop. Users must check the status of each item individually before making a purchase.',
            )}
          </p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-3">
            {statusNotes.map((item) => (
              <li
                key={item.status}
                className="rounded-xl border border-line bg-paper px-3 py-2"
              >
                <p
                  className={cn(
                    'flex items-center gap-1.5 text-[10.5px] font-semibold',
                    item.tone,
                  )}
                >
                  <item.icon className="h-3.5 w-3.5" />
                  {t(item.label)}
                </p>
                <p className="mt-1 text-[10px] leading-snug text-ink-3">
                  {t(item.description)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
