import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FEE_TIERS, FeeTier } from '../data/posterData';

interface FeesSectionProps {
  selectedClassId: string;
  onSelectFeeTier: (tier: FeeTier) => void;
}

type BillingCycle = 1 | 3 | 6;

const CYCLE_OPTIONS: { months: BillingCycle; label: string }[] = [
  { months: 1, label: 'Monthly' },
  { months: 3, label: '3 Months' },
  { months: 6, label: '6 Months' },
];

export const FeesSection: React.FC<FeesSectionProps> = ({
  selectedClassId,
  onSelectFeeTier,
}) => {
  const [cycle, setCycle] = useState<BillingCycle>(1);

  const formatINR = (amount: number) =>
    `₹${amount.toLocaleString('en-IN')}`;

  return (
    <section id="fees" className="bg-white border-b border-[#E5E5E5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-xs sm:text-sm font-medium text-[#525252] mb-2">
              Monthly Fees · Transparent Schedule
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A]">
              Class-Wise Fee Structure
            </h2>
          </div>

          {/* Interactive fee planner control inside section toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="text-xs font-medium text-[#525252]">Estimate total for:</span>
            <div
              role="group"
              aria-label="Fee estimation period"
              className="inline-flex items-center p-1 bg-[#F5F5F5] border border-[#E5E5E5] self-start"
            >
              {CYCLE_OPTIONS.map((option) => {
                const active = cycle === option.months;
                return (
                  <button
                    key={option.months}
                    type="button"
                    onClick={() => setCycle(option.months)}
                    aria-pressed={active}
                    className={`min-h-[36px] px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                      active
                        ? 'bg-[#0A0A0A] text-white'
                        : 'text-[#525252] hover:text-[#0A0A0A]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Desktop Ledger Table */}
        <div className="hidden md:block border border-[#E5E5E5]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F7F7F7] border-b border-[#E5E5E5] text-xs font-semibold text-[#525252]">
                <th className="py-4 px-6">Class</th>
                <th className="py-4 px-6">Stage</th>
                <th className="py-4 px-6">Academic Focus</th>
                <th className="py-4 px-6 text-right">Monthly Fee</th>
                {cycle > 1 && (
                  <th className="py-4 px-6 text-right">{cycle}-Month Estimate</th>
                )}
                <th className="py-4 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5E5]">
              {FEE_TIERS.map((tier) => {
                const isSelected = selectedClassId === tier.id;
                return (
                  <tr
                    key={tier.id}
                    className={`transition-colors duration-150 ${
                      isSelected ? 'bg-[#F7F7F7]' : 'bg-white hover:bg-[#FAFAFA]'
                    }`}
                  >
                    <td className="py-5 px-6 font-display text-lg font-semibold text-[#0A0A0A] whitespace-nowrap">
                      {tier.label}
                    </td>
                    <td className="py-5 px-6 text-sm text-[#525252] whitespace-nowrap">
                      {tier.gradeSpan}
                    </td>
                    <td className="py-5 px-6 text-sm text-[#404040]">
                      {tier.focusNote}
                    </td>
                    <td className="py-5 px-6 text-right font-mono text-base font-semibold text-[#0A0A0A] tabular-nums whitespace-nowrap">
                      {formatINR(tier.monthlyFee)} / Month
                    </td>
                    {cycle > 1 && (
                      <td className="py-5 px-6 text-right font-mono text-sm text-[#525252] tabular-nums whitespace-nowrap">
                        {formatINR(tier.monthlyFee * cycle)}
                      </td>
                    )}
                    <td className="py-5 px-6 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onSelectFeeTier(tier)}
                        className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-semibold border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                          isSelected
                            ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                            : 'bg-white text-[#0A0A0A] border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white'
                        }`}
                      >
                        <span>{isSelected ? 'Selected' : 'Select Class'}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Fee List (optimized for narrow screens, zero horizontal scroll) */}
        <div className="md:hidden divide-y divide-[#E5E5E5] border border-[#E5E5E5]">
          {FEE_TIERS.map((tier) => {
            const isSelected = selectedClassId === tier.id;
            return (
              <div
                key={tier.id}
                className={`p-5 transition-colors duration-150 ${
                  isSelected ? 'bg-[#F7F7F7]' : 'bg-white'
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#0A0A0A]">
                      {tier.label}
                    </h3>
                    <p className="text-xs text-[#525252] mt-0.5">{tier.gradeSpan}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-mono text-lg font-semibold text-[#0A0A0A] tabular-nums">
                      {formatINR(tier.monthlyFee)}
                      <span className="text-xs font-normal text-[#525252]"> / mo</span>
                    </p>
                    {cycle > 1 && (
                      <p className="font-mono text-xs text-[#525252] tabular-nums mt-0.5">
                        {formatINR(tier.monthlyFee * cycle)} for {cycle} mo
                      </p>
                    )}
                  </div>
                </div>

                <p className="text-sm text-[#404040] mt-3 mb-4">{tier.focusNote}</p>

                <button
                  type="button"
                  onClick={() => onSelectFeeTier(tier)}
                  className={`w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium border transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                      : 'bg-white text-[#0A0A0A] border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white'
                  }`}
                >
                  <span>{isSelected ? 'Selected for Admission' : `Register for ${tier.label}`}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>

        <p className="text-xs sm:text-sm text-[#525252] mt-5">
          All fees listed are standard monthly tuition rates for Classes 1st through 9th. Selecting a class pre-fills the admission form below.
        </p>
      </div>
    </section>
  );
};
