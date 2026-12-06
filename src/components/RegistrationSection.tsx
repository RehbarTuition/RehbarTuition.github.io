import React, { useEffect, useState } from 'react';
import { Check, Copy, Eye, MapPin, Phone, RotateCcw } from 'lucide-react';
import { CENTRE_INFO, FEE_TIERS, SUBJECTS } from '../data/posterData';

interface RegistrationSectionProps {
  selectedClassId: string;
  onClassChange: (classId: string) => void;
  highlightedSubject: string | null;
  onOpenPoster: () => void;
}

interface FormErrors {
  studentName?: string;
  phone?: string;
  subjects?: string;
}

interface SubmittedInquiry {
  studentName: string;
  guardianName: string;
  phone: string;
  classLabel: string;
  monthlyFee: number;
  subjects: string[];
}

export const RegistrationSection: React.FC<RegistrationSectionProps> = ({
  selectedClassId,
  onClassChange,
  highlightedSubject,
  onOpenPoster,
}) => {
  const [studentName, setStudentName] = useState('');
  const [guardianName, setGuardianName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(
    SUBJECTS.map((s) => s.name)
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (highlightedSubject) {
      setSelectedSubjects((prev) =>
        prev.includes(highlightedSubject) ? prev : [...prev, highlightedSubject]
      );
      setSubmitted(null);
    }
  }, [highlightedSubject]);

  const currentTier =
    FEE_TIERS.find((t) => t.id === selectedClassId) ?? FEE_TIERS[0];

  const toggleSubject = (name: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
    setErrors((prev) => ({ ...prev, subjects: undefined }));
  };

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      // Fallback ignored gracefully if clipboard API unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    const cleanName = studentName.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      nextErrors.studentName = 'Please enter the student full name.';
    }

    if (digitsOnly.length < 10 || digitsOnly.length > 12) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }

    if (selectedSubjects.length === 0) {
      nextErrors.subjects = 'Please select at least one subject.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted({
      studentName: cleanName,
      guardianName: guardianName.trim(),
      phone: digitsOnly,
      classLabel: currentTier.label,
      monthlyFee: currentTier.monthlyFee,
      subjects: selectedSubjects,
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setStudentName('');
    setGuardianName('');
    setPhone('');
    setSelectedSubjects(SUBJECTS.map((s) => s.name));
    setErrors({});
  };

  const buildSummaryText = (inquiry: SubmittedInquiry) =>
    [
      `Admission Inquiry — ${CENTRE_INFO.name}`,
      `Student: ${inquiry.studentName}`,
      inquiry.guardianName ? `Parent/Guardian: ${inquiry.guardianName}` : null,
      `Phone: ${inquiry.phone}`,
      `Class: ${inquiry.classLabel} (₹${inquiry.monthlyFee}/Month)`,
      `Subjects: ${inquiry.subjects.join(', ')}`,
      `Session Start: ${CENTRE_INFO.startDate}`,
      `Venue: ${CENTRE_INFO.venue}`,
    ]
      .filter(Boolean)
      .join('\n');

  return (
    <section id="register" className="bg-white border-b border-[#E5E5E5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Venue, Start Date, Direct Contact Numbers */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#525252] mb-2">
                {CENTRE_INFO.admissionStatus} · Starting {CENTRE_INFO.startDate}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A] mb-4">
                Register for the New Batch
              </h2>
              <p className="text-sm sm:text-base text-[#404040] leading-relaxed mb-8">
                Seats are open for Classes 1st to 9th. Visit the centre in person, call either contact number directly, or prepare your registration details using the form.
              </p>

              {/* Venue Block */}
              <div className="border-t border-[#E5E5E5] py-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#0A0A0A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[#525252]">Venue</p>
                    <p className="text-base sm:text-lg font-semibold text-[#0A0A0A] mt-1">
                      {CENTRE_INFO.venue}
                    </p>
                    <p className="text-sm text-[#525252] mt-1">
                      Classes start from {CENTRE_INFO.startDate}
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct Contact Numbers */}
              <div className="border-t border-b border-[#E5E5E5] py-6">
                <p className="text-xs font-medium text-[#525252] mb-4">Contact Numbers</p>
                <div className="space-y-3">
                  {CENTRE_INFO.phones.map((number) => {
                    const isCopied = copiedKey === `phone-${number}`;
                    return (
                      <div
                        key={number}
                        className="flex items-center justify-between gap-3 border border-[#E5E5E5] px-4 py-3"
                      >
                        <a
                          href={`tel:${number}`}
                          className="inline-flex items-center gap-2.5 font-mono text-base sm:text-lg font-semibold text-[#0A0A0A] tabular-nums hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                        >
                          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{number}</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopy(number, `phone-${number}`)}
                          className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0A0A0A] border border-[#D4D4D4] hover:border-[#0A0A0A] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={onOpenPoster}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-[#0A0A0A] border border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
              >
                <Eye className="w-4 h-4" aria-hidden="true" />
                <span>Inspect Original Poster</span>
              </button>
            </div>
          </div>

          {/* Right column: Registration Form or Confirmation Card */}
          <div className="lg:col-span-7 border border-[#0A0A0A] bg-[#FAFAFA] p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            {submitted ? (
              <div className="flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#E5E5E5]">
                    <div>
                      <p className="text-xs font-medium text-[#525252]">
                        Registration Summary Ready
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] mt-1">
                        Thank you, {submitted.studentName}
                      </h3>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#0A0A0A] border border-[#0A0A0A] px-3 py-1.5 whitespace-nowrap shrink-0">
                      Confirmed
                    </span>
                  </div>

                  <p className="text-sm text-[#404040] mt-5 mb-6 leading-relaxed">
                    Your admission details have been prepared below. Call either centre number or copy this summary to share your registration directly with the faculty.
                  </p>

                  <dl className="bg-white border border-[#E5E5E5] divide-y divide-[#E5E5E5] text-sm">
                    <div className="p-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-[#525252]">Student Name</dt>
                      <dd className="font-semibold text-[#0A0A0A]">{submitted.studentName}</dd>
                    </div>
                    {submitted.guardianName && (
                      <div className="p-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                        <dt className="text-[#525252]">Parent / Guardian</dt>
                        <dd className="font-medium text-[#0A0A0A]">{submitted.guardianName}</dd>
                      </div>
                    )}
                    <div className="p-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-[#525252]">Mobile Number</dt>
                      <dd className="font-mono tabular-nums font-medium text-[#0A0A0A]">
                        {submitted.phone}
                      </dd>
                    </div>
                    <div className="p-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-[#525252]">Selected Class & Fee</dt>
                      <dd className="font-mono tabular-nums font-semibold text-[#0A0A0A]">
                        {submitted.classLabel} — ₹{submitted.monthlyFee.toLocaleString('en-IN')} / Month
                      </dd>
                    </div>
                    <div className="p-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-[#525252]">Subjects</dt>
                      <dd className="font-medium text-[#0A0A0A] sm:text-right">
                        {submitted.subjects.join(', ')}
                      </dd>
                    </div>
                    <div className="p-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-[#525252]">Session Start & Venue</dt>
                      <dd className="font-medium text-[#0A0A0A] sm:text-right">
                        {CENTRE_INFO.startDate} · {CENTRE_INFO.venue}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-7 pt-5 border-t border-[#E5E5E5] flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => handleCopy(buildSummaryText(submitted), 'summary')}
                    className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0A0A0A] hover:bg-[#262626] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    {copiedKey === 'summary' ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Summary Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Admission Summary</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`tel:${CENTRE_INFO.phones[0]}`}
                    className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0A0A0A] bg-white border border-[#0A0A0A] hover:bg-[#F0F0F0] transition-colors duration-150 whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="min-h-[46px] inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-medium text-[#525252] hover:text-[#0A0A0A] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>New Form</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="pb-4 border-b border-[#E5E5E5] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-bold text-[#0A0A0A]">
                    Student Registration Form
                  </h3>
                  <span className="font-mono text-sm font-semibold text-[#0A0A0A] tabular-nums">
                    {currentTier.label}: ₹{currentTier.monthlyFee.toLocaleString('en-IN')}/mo
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="student-name"
                      className="block text-xs font-semibold text-[#0A0A0A] mb-2"
                    >
                      Student Full Name *
                    </label>
                    <input
                      id="student-name"
                      type="text"
                      value={studentName}
                      onChange={(e) => {
                        setStudentName(e.target.value);
                        setErrors((prev) => ({ ...prev, studentName: undefined }));
                      }}
                      placeholder="Enter student name"
                      aria-invalid={Boolean(errors.studentName)}
                      aria-describedby={errors.studentName ? 'student-name-error' : undefined}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white text-[#0A0A0A] border border-[#CCCCCC] focus:border-[#0A0A0A] focus:outline-none placeholder:text-[#8C8C8C]"
                    />
                    {errors.studentName && (
                      <p id="student-name-error" role="alert" className="text-xs font-medium text-[#0A0A0A] mt-1.5">
                        Required: {errors.studentName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="guardian-name"
                      className="block text-xs font-semibold text-[#0A0A0A] mb-2"
                    >
                      Parent / Guardian Name
                    </label>
                    <input
                      id="guardian-name"
                      type="text"
                      value={guardianName}
                      onChange={(e) => setGuardianName(e.target.value)}
                      placeholder="Optional"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white text-[#0A0A0A] border border-[#CCCCCC] focus:border-[#0A0A0A] focus:outline-none placeholder:text-[#8C8C8C]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="phone-number"
                      className="block text-xs font-semibold text-[#0A0A0A] mb-2"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="phone-number"
                      type="tel"
                      inputMode="numeric"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="10-digit mobile number"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm font-mono tabular-nums bg-white text-[#0A0A0A] border border-[#CCCCCC] focus:border-[#0A0A0A] focus:outline-none placeholder:font-sans placeholder:text-[#8C8C8C]"
                    />
                    {errors.phone && (
                      <p id="phone-error" role="alert" className="text-xs font-medium text-[#0A0A0A] mt-1.5">
                        Required: {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="class-tier"
                      className="block text-xs font-semibold text-[#0A0A0A] mb-2"
                    >
                      Class & Monthly Fee *
                    </label>
                    <select
                      id="class-tier"
                      value={selectedClassId}
                      onChange={(e) => onClassChange(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white text-[#0A0A0A] border border-[#CCCCCC] focus:border-[#0A0A0A] focus:outline-none"
                    >
                      {FEE_TIERS.map((tier) => (
                        <option key={tier.id} value={tier.id}>
                          {tier.label} — ₹{tier.monthlyFee.toLocaleString('en-IN')} / Month
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <fieldset>
                  <legend className="text-xs font-semibold text-[#0A0A0A] mb-2.5">
                    Subjects Required *
                  </legend>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {SUBJECTS.map((subject) => {
                      const checked = selectedSubjects.includes(subject.name);
                      return (
                        <label
                          key={subject.id}
                          className={`min-h-[44px] px-3.5 py-2.5 border text-sm font-medium flex items-center gap-2.5 cursor-pointer transition-colors duration-150 select-none ${
                            checked
                              ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                              : 'bg-white text-[#0A0A0A] border-[#CCCCCC] hover:border-[#0A0A0A]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleSubject(subject.name)}
                            className="sr-only"
                          />
                          <span
                            aria-hidden="true"
                            className={`w-4 h-4 border flex items-center justify-center shrink-0 ${
                              checked
                                ? 'border-white bg-white text-[#0A0A0A]'
                                : 'border-[#737373] bg-white'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3 stroke-[3]" />}
                          </span>
                          <span className="truncate">{subject.name}</span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.subjects && (
                    <p role="alert" className="text-xs font-medium text-[#0A0A0A] mt-2">
                      Required: {errors.subjects}
                    </p>
                  )}
                </fieldset>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full min-h-[48px] px-6 py-3.5 text-sm font-semibold text-white bg-[#0A0A0A] hover:bg-[#262626] active:scale-[0.99] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                  >
                    Prepare Admission Registration
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
