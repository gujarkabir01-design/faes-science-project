import { useState, type FormEvent } from 'react';
import {
  Building2,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Trash2,
  User,
} from 'lucide-react';
import { EMPTY_CONTACT_DETAILS, type ContactDetails } from '../data/projectData';

const STORAGE_KEY = 'faes_science_project_contact_v2';

function loadSavedContact(): ContactDetails {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_CONTACT_DETAILS;
    const parsed = JSON.parse(raw) as Partial<ContactDetails>;
    return {
      schoolName: parsed.schoolName ?? '',
      coordinatorName: parsed.coordinatorName ?? '',
      email: parsed.email ?? '',
      phone: parsed.phone ?? '',
      address: parsed.address ?? '',
      officeHours: parsed.officeHours ?? '',
      note: parsed.note ?? '',
    };
  } catch {
    return EMPTY_CONTACT_DETAILS;
  }
}

export function ContactSection() {
  const [contact, setContact] = useState<ContactDetails>(() => loadSavedContact());
  const [draft, setDraft] = useState<ContactDetails>(contact);
  const [isEditing, setIsEditing] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const hasAnyDetail = Object.values(contact).some((val) => val.trim().length > 0);

  function startEditing() {
    setDraft(contact);
    setFeedback('');
    setIsEditing(true);
  }

  function handleSave(e: FormEvent) {
    e.preventDefault();
    const cleaned: ContactDetails = {
      schoolName: draft.schoolName.trim(),
      coordinatorName: draft.coordinatorName.trim(),
      email: draft.email.trim(),
      phone: draft.phone.trim(),
      address: draft.address.trim(),
      officeHours: draft.officeHours.trim(),
      note: draft.note.trim(),
    };

    setContact(cleaned);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cleaned));
    } catch {
      // Ignore storage errors silently
    }
    setIsEditing(false);
    setFeedback('Contact details saved in this browser.');
    window.setTimeout(() => setFeedback(''), 4000);
  }

  function handleClear() {
    setContact(EMPTY_CONTACT_DETAILS);
    setDraft(EMPTY_CONTACT_DETAILS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors silently
    }
    setIsEditing(false);
    setFeedback('Contact details cleared.');
    window.setTimeout(() => setFeedback(''), 4000);
  }

  async function handleCopyEmail() {
    if (!contact.email) return;
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 bg-[#f8fafc] border-b border-[#e2e8f0]"
    >
      <div className="mx-auto max-w-[1180px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#6d28d9]">Contact Us</p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-[clamp(1.7rem,2.8vw,2.25rem)] font-bold tracking-tight text-[#0f172a] leading-snug"
            >
              School &amp; project contact details.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#475569] max-w-[44ch]">
              {contact.note ||
                'Add your official school name, coordinator contact, email address, phone number, and exhibition room details below. Nothing is pre-filled with placeholder numbers or emails.'}
            </p>

            {feedback && (
              <p
                role="status"
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#15803d]"
              >
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{feedback}</span>
              </p>
            )}

            {!isEditing && (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={startEditing}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1e40af] transition-colors"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{hasAnyDetail ? 'Edit Contact Details' : 'Add Contact Details'}</span>
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Editable Form or Clean Display Card */}
          <div className="lg:col-span-7">
            {isEditing ? (
              <form
                onSubmit={handleSave}
                className="rounded-xl border border-[#cbd5e1] bg-white p-6 sm:p-7 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2e8f0] pb-3">
                  <h3 className="font-display text-[17px] font-bold text-[#0f172a]">
                    Edit School / Project Contact
                  </h3>
                  <span className="text-xs text-[#64748b]">Saved locally in this browser</span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-school"
                      className="block text-xs font-medium text-[#334155] mb-1.5"
                    >
                      School / Organization Name
                    </label>
                    <input
                      id="contact-school"
                      type="text"
                      value={draft.schoolName}
                      onChange={(e) => setDraft({ ...draft, schoolName: e.target.value })}
                      placeholder="Enter school or project name"
                      className="w-full rounded-lg border border-[#cbd5e1] bg-white px-3 py-2 text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#1d4ed8] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-coordinator"
                      className="block text-xs font-medium text-[#334155] mb-1.5"
                    >
                      Coordinator / Teacher Name
                    </label>
                    <input
                      id="contact-coordinator"
                      type="text"
                      value={draft.coordinatorName}
                      onChange={(e) => setDraft({ ...draft, coordinatorName: e.target.value })}
                      placeholder="Enter coordinator name"
                      className="w-full rounded-lg border border-[#cbd5e1] bg-white px-3 py-2 text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#1d4ed8] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#334155] mb-1.5"
                    >
                      Official Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={draft.email}
                      onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                      placeholder="Enter your email address"
                      className="w-full rounded-lg border border-[#cbd5e1] bg-white px-3 py-2 text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#1d4ed8] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium text-[#334155] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={draft.phone}
                      onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                      placeholder="Enter your phone number"
                      className="w-full rounded-lg border border-[#cbd5e1] bg-white px-3 py-2 text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#1d4ed8] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-address"
                    className="block text-xs font-medium text-[#334155] mb-1.5"
                  >
                    School Address / Exhibition Room
                  </label>
                  <input
                    id="contact-address"
                    type="text"
                    value={draft.address}
                    onChange={(e) => setDraft({ ...draft, address: e.target.value })}
                    placeholder="Enter building, room, or street address"
                    className="w-full rounded-lg border border-[#cbd5e1] bg-white px-3 py-2 text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#1d4ed8] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-hours"
                    className="block text-xs font-medium text-[#334155] mb-1.5"
                  >
                    Visiting / Office Hours
                  </label>
                  <input
                    id="contact-hours"
                    type="text"
                    value={draft.officeHours}
                    onChange={(e) => setDraft({ ...draft, officeHours: e.target.value })}
                    placeholder="Enter visiting days and hours"
                    className="w-full rounded-lg border border-[#cbd5e1] bg-white px-3 py-2 text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#1d4ed8] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-note"
                    className="block text-xs font-medium text-[#334155] mb-1.5"
                  >
                    Short Message (Optional)
                  </label>
                  <textarea
                    id="contact-note"
                    rows={3}
                    value={draft.note}
                    onChange={(e) => setDraft({ ...draft, note: e.target.value })}
                    placeholder="Add a brief welcome note for parents, teachers, or visitors"
                    className="w-full rounded-lg border border-[#cbd5e1] bg-white px-3 py-2 text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#1d4ed8] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e2e8f0] pt-4">
                  <button
                    type="button"
                    onClick={handleClear}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#64748b] hover:text-[#dc2626] transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Clear all</span>
                  </button>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="rounded-lg border border-[#cbd5e1] bg-white px-4 py-2 text-sm font-medium text-[#334155] hover:bg-[#f8fafc] transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-lg bg-[#1d4ed8] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1e40af] transition-colors"
                    >
                      Save Details
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              <div className="rounded-xl border border-[#e2e8f0] bg-white divide-y divide-[#e2e8f0]">
                <div className="grid grid-cols-1 divide-y divide-[#e2e8f0] sm:grid-cols-2 sm:divide-y-0 sm:divide-x">
                  <div className="flex items-start gap-3 p-5">
                    <Building2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#64748b]">School / Organization</p>
                      <p
                        className={`mt-1 text-sm ${
                          contact.schoolName ? 'font-semibold text-[#0f172a]' : 'text-[#94a3b8]'
                        }`}
                      >
                        {contact.schoolName || 'Not added yet'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-5">
                    <User className="mt-0.5 h-4 w-4 shrink-0 text-[#6d28d9]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#64748b]">Coordinator</p>
                      <p
                        className={`mt-1 text-sm ${
                          contact.coordinatorName
                            ? 'font-semibold text-[#0f172a]'
                            : 'text-[#94a3b8]'
                        }`}
                      >
                        {contact.coordinatorName || 'Not added yet'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 divide-y divide-[#e2e8f0] sm:grid-cols-2 sm:divide-y-0 sm:divide-x">
                  <div className="flex items-start gap-3 p-5">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8]" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-[#64748b]">Email Address</p>
                      {contact.email ? (
                        <>
                          <a
                            href={`mailto:${contact.email}`}
                            className="mt-1 block truncate text-sm font-semibold text-[#1d4ed8] hover:underline"
                          >
                            {contact.email}
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyEmail}
                            className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[#64748b] hover:text-[#0f172a] transition-colors"
                          >
                            {copiedEmail ? (
                              <>
                                <Check className="h-3 w-3 text-[#15803d]" aria-hidden="true" />
                                <span className="text-[#15803d]">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" aria-hidden="true" />
                                <span>Copy email</span>
                              </>
                            )}
                          </button>
                        </>
                      ) : (
                        <p className="mt-1 text-sm text-[#94a3b8]">Not added yet</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-5">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#6d28d9]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#64748b]">Phone Number</p>
                      {contact.phone ? (
                        <a
                          href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}
                          className="mt-1 block text-sm font-semibold text-[#1d4ed8] hover:underline tabular-nums"
                        >
                          {contact.phone}
                        </a>
                      ) : (
                        <p className="mt-1 text-sm text-[#94a3b8]">Not added yet</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 divide-y divide-[#e2e8f0] sm:grid-cols-2 sm:divide-y-0 sm:divide-x">
                  <div className="flex items-start gap-3 p-5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium text-[#64748b]">Address / Room</p>
                      <p
                        className={`mt-1 text-sm leading-relaxed ${
                          contact.address ? 'text-[#334155]' : 'text-[#94a3b8]'
                        }`}
                      >
                        {contact.address || 'Not added yet'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#6d28d9]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium text-[#64748b]">Visiting Hours</p>
                      <p
                        className={`mt-1 text-sm leading-relaxed ${
                          contact.officeHours ? 'text-[#334155]' : 'text-[#94a3b8]'
                        }`}
                      >
                        {contact.officeHours || 'Not added yet'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
