import {
  Phone,
  ExternalLink,
  Shield,
  AlertTriangle,
  Info,
  CheckCircle,
  Lock,
  Globe,
  CreditCard,
} from "lucide-react";

// ─── colour tokens ────────────────────────────────────────────────────────────
const PRIMARY  = "#1E3A5F";
const BG       = "#F9FAFB";
const WHITE    = "#ffffff";
const DANGER   = "#DC2626";
const BLUE     = "#1D4ED8";
const PURPLE   = "#6D28D9";
const GREEN    = "#15803D";

// ─── Types ────────────────────────────────────────────────────────────────────
interface SectionCardProps {
  accentColor: string;
  accentBg: string;
  children: React.ReactNode;
}

interface ContactRowProps {
  icon: React.ReactNode;
  label: string;
  detail: React.ReactNode;
}

interface GuideCardProps {
  icon: React.ReactNode;
  title: string;
  accentColor: string;
  children: React.ReactNode;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionCard({ accentColor, accentBg, children }: SectionCardProps) {
  return (
    <div
      style={{
        backgroundColor: WHITE,
        borderRadius: 12,
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        borderLeft: `6px solid ${accentColor}`,
        overflow: "hidden",
      }}
    >
      <div style={{ padding: "32px 36px" }}>{children}</div>
    </div>
  );
}

function SectionHeading({
  color,
  icon,
  title,
  id,
}: {
  color: string;
  icon: React.ReactNode;
  title: string;
  id: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        marginBottom: 28,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 48,
          height: 48,
          borderRadius: "50%",
          backgroundColor: color,
          flexShrink: 0,
        }}
        aria-hidden="true"
      >
        {icon}
      </div>
      <h2
        id={id}
        style={{
          margin: 0,
          fontSize: "clamp(22px, 3vw, 28px)",
          fontWeight: 800,
          color: PRIMARY,
          lineHeight: 1.2,
        }}
      >
        {title}
      </h2>
    </div>
  );
}

function ContactRow({ icon, label, detail }: ContactRowProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 16,
        padding: "16px 0",
        borderBottom: "1px solid #E5E7EB",
      }}
    >
      <div style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true">
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <div
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: PRIMARY,
            marginBottom: 4,
            lineHeight: 1.4,
          }}
        >
          {label}
        </div>
        <div style={{ fontSize: 18, color: "#374151", lineHeight: 1.6 }}>
          {detail}
        </div>
      </div>
    </div>
  );
}

function TelLink({ number, display }: { number: string; display?: string }) {
  return (
    <a
      href={`tel:${number.replace(/\D/g, "")}`}
      style={{
        color: BLUE,
        fontWeight: 700,
        textDecoration: "underline",
        textUnderlineOffset: 3,
        fontSize: "inherit",
      }}
    >
      {display ?? number}
    </a>
  );
}

function ExtLink({ href, label }: { href: string; label?: string }) {
  return (
    <a
      href={`https://${href}`}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        color: BLUE,
        fontWeight: 700,
        textDecoration: "underline",
        textUnderlineOffset: 3,
        fontSize: "inherit",
        wordBreak: "break-all",
      }}
    >
      {label ?? href}
      <ExternalLink size={16} aria-hidden="true" />
    </a>
  );
}

function GuideCard({ icon, title, accentColor, children }: GuideCardProps) {
  return (
    <div
      style={{
        backgroundColor: WHITE,
        borderRadius: 12,
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        borderLeft: `6px solid ${accentColor}`,
        padding: "32px 36px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          marginBottom: 24,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 48,
            height: 48,
            borderRadius: "50%",
            backgroundColor: accentColor,
            flexShrink: 0,
          }}
          aria-hidden="true"
        >
          {icon}
        </div>
        <h3
          style={{
            margin: 0,
            fontSize: "clamp(20px, 2.5vw, 24px)",
            fontWeight: 800,
            color: PRIMARY,
            lineHeight: 1.25,
          }}
        >
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}

function GuideStep({
  number,
  children,
}: {
  number: number;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 16,
        marginBottom: 16,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 32,
          height: 32,
          borderRadius: "50%",
          backgroundColor: PRIMARY,
          color: WHITE,
          fontWeight: 800,
          fontSize: 15,
          flexShrink: 0,
          marginTop: 2,
        }}
        aria-hidden="true"
      >
        {number}
      </div>
      <p
        style={{
          margin: 0,
          fontSize: 18,
          color: "#374151",
          lineHeight: 1.65,
        }}
      >
        {children}
      </p>
    </div>
  );
}

function Tip({ children }: { children: React.ReactNode }) {
  return (
    <div
      role="note"
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 12,
        backgroundColor: "#F0FDF4",
        border: "1px solid #86EFAC",
        borderRadius: 8,
        padding: "14px 18px",
        marginTop: 20,
      }}
    >
      <CheckCircle
        size={22}
        color={GREEN}
        strokeWidth={2}
        style={{ flexShrink: 0, marginTop: 1 }}
        aria-hidden="true"
      />
      <p style={{ margin: 0, fontSize: 18, color: "#166534", lineHeight: 1.6 }}>
        {children}
      </p>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ResourcesPage() {
  const divider = (
    <div
      style={{
        borderBottom: "1px solid #E5E7EB",
        margin: "0",
        padding: 0,
      }}
    />
  );

  return (
    <div style={{ backgroundColor: BG, minHeight: "100vh" }}>
      {/* ── Page header ───────────────────────────────────────────────────────── */}
      <header
        style={{
          backgroundColor: PRIMARY,
          color: WHITE,
          padding: "52px 24px 44px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "rgba(255,255,255,0.12)",
              borderRadius: "50%",
              width: 80,
              height: 80,
              marginBottom: 20,
            }}
            aria-hidden="true"
          >
            <Info size={44} strokeWidth={1.8} color={WHITE} />
          </div>
          <h1
            style={{
              margin: "0 0 14px",
              fontSize: "clamp(30px, 5vw, 48px)",
              fontWeight: 800,
              lineHeight: 1.15,
              color: WHITE,
            }}
          >
            Resources &amp; Help
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: "clamp(18px, 2.2vw, 22px)",
              lineHeight: 1.6,
              color: "rgba(255,255,255,0.88)",
            }}
          >
            Contact information and guides to protect yourself from scams.
          </p>
        </div>
      </header>

      {/* ── Main content ──────────────────────────────────────────────────────── */}
      <main
        style={{
          maxWidth: 900,
          margin: "0 auto",
          padding: "48px 24px 80px",
          display: "flex",
          flexDirection: "column",
          gap: 40,
        }}
      >
        {/* ── Section 1: Emergency Contacts ─────────────────────────────────── */}
        <section aria-labelledby="emergency-heading">
          <SectionCard accentColor={DANGER} accentBg="#FEF2F2">
            <SectionHeading
              id="emergency-heading"
              color={DANGER}
              icon={<AlertTriangle size={26} color={WHITE} strokeWidth={2.5} />}
              title="Emergency Contacts"
            />

            {/* 911 — big prominent call-out */}
            <div
              style={{
                backgroundColor: "#FEF2F2",
                border: `2px solid ${DANGER}`,
                borderRadius: 10,
                padding: "20px 24px",
                marginBottom: 24,
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
              role="note"
            >
              <AlertTriangle
                size={32}
                color={DANGER}
                strokeWidth={2.5}
                style={{ flexShrink: 0 }}
                aria-hidden="true"
              />
              <div>
                <div
                  style={{
                    fontSize: 26,
                    fontWeight: 900,
                    color: DANGER,
                    lineHeight: 1.1,
                  }}
                >
                  🚨{" "}
                  <a
                    href="tel:911"
                    style={{
                      color: DANGER,
                      textDecoration: "underline",
                      textUnderlineOffset: 3,
                    }}
                  >
                    911
                  </a>
                </div>
                <div
                  style={{ fontSize: 18, color: "#7F1D1D", fontWeight: 600 }}
                >
                  For immediate emergencies
                </div>
              </div>
            </div>

            <ContactRow
              icon={<Phone size={24} color={DANGER} strokeWidth={2} />}
              label="Fort Worth Police Non-Emergency"
              detail={<TelLink number="817-392-4222" />}
            />
            <ContactRow
              icon={<ExternalLink size={24} color={DANGER} strokeWidth={2} />}
              label="Fort Worth Police Online Fraud Report"
              detail={
                <ExtLink
                  href="police.fortworthtexas.gov/onlineservices/Identity-Theft-Fraud-Report"
                  label="Identity Theft & Fraud Report"
                />
              }
            />
          </SectionCard>
        </section>

        {/* ── Section 2: Federal Agencies ───────────────────────────────────── */}
        <section aria-labelledby="federal-heading">
          <SectionCard accentColor={BLUE} accentBg="#EFF6FF">
            <SectionHeading
              id="federal-heading"
              color={BLUE}
              icon={<Shield size={26} color={WHITE} strokeWidth={2} />}
              title="Federal Agencies"
            />

            <ContactRow
              icon={<ExternalLink size={24} color={BLUE} strokeWidth={2} />}
              label="FTC — Federal Trade Commission"
              detail={
                <>
                  <ExtLink
                    href="ReportFraud.ftc.gov"
                    label="ReportFraud.ftc.gov"
                  />{" "}
                  &nbsp;|&nbsp; <TelLink number="1-877-382-4357" />
                </>
              }
            />
            <ContactRow
              icon={<ExternalLink size={24} color={BLUE} strokeWidth={2} />}
              label="FBI Internet Crime Complaint Center (IC3)"
              detail={<ExtLink href="ic3.gov" label="ic3.gov" />}
            />
            <ContactRow
              icon={<Phone size={24} color={BLUE} strokeWidth={2} />}
              label="Social Security Administration Fraud Hotline"
              detail={<TelLink number="1-800-269-0271" />}
            />
            <ContactRow
              icon={<Phone size={24} color={BLUE} strokeWidth={2} />}
              label="IRS Impersonation Scam Reporting"
              detail={<TelLink number="1-800-366-4484" />}
            />
          </SectionCard>
        </section>

        {/* ── Section 3: Texas State Resources ──────────────────────────────── */}
        <section aria-labelledby="texas-heading">
          <SectionCard accentColor={PURPLE} accentBg="#F5F3FF">
            <SectionHeading
              id="texas-heading"
              color={PURPLE}
              icon={<Shield size={26} color={WHITE} strokeWidth={2} />}
              title="Texas State Resources"
            />

            <ContactRow
              icon={<Phone size={24} color={PURPLE} strokeWidth={2} />}
              label="Texas Attorney General — Consumer Protection Division"
              detail={
                <>
                  <TelLink number="1-800-621-0508" /> &nbsp;|&nbsp;{" "}
                  <ExtLink
                    href="texasattorneygeneral.gov"
                    label="texasattorneygeneral.gov"
                  />
                </>
              }
            />
            <ContactRow
              icon={<ExternalLink size={24} color={PURPLE} strokeWidth={2} />}
              label="Texas Identity Theft Resources"
              detail={
                <ExtLink
                  href="texasattorneygeneral.gov/consumer-protection/id-theft-scam-protection"
                  label="ID Theft &amp; Scam Protection Guide"
                />
              }
            />
          </SectionCard>
        </section>

        {/* ── Section 4: Local Fort Worth Support ───────────────────────────── */}
        <section aria-labelledby="local-heading">
          <SectionCard accentColor={GREEN} accentBg="#F0FDF4">
            <SectionHeading
              id="local-heading"
              color={GREEN}
              icon={<CheckCircle size={26} color={WHITE} strokeWidth={2} />}
              title="Local Fort Worth Support"
            />

            <ContactRow
              icon={<Phone size={24} color={GREEN} strokeWidth={2} />}
              label="Tarrant County 211 — United Way Helpline"
              detail={
                <>
                  Dial{" "}
                  <a
                    href="tel:211"
                    style={{
                      color: BLUE,
                      fontWeight: 700,
                      textDecoration: "underline",
                      textUnderlineOffset: 3,
                      fontSize: "inherit",
                    }}
                  >
                    2-1-1
                  </a>{" "}
                  for local resources
                </>
              }
            />
            <ContactRow
              icon={<ExternalLink size={24} color={GREEN} strokeWidth={2} />}
              label="Area Agency on Aging of Tarrant County"
              detail={
                <ExtLink href="aaatarrant.org" label="aaatarrant.org" />
              }
            />
            <ContactRow
              icon={<ExternalLink size={24} color={GREEN} strokeWidth={2} />}
              label="Fort Worth Public Library — Free Digital Literacy Classes"
              detail={
                <ExtLink
                  href="fortworthlibrary.org"
                  label="fortworthlibrary.org"
                />
              }
            />
          </SectionCard>
        </section>

        {/* ── Section 5: Self-Help Guides ───────────────────────────────────── */}
        <section aria-labelledby="guides-heading">
          <h2
            id="guides-heading"
            style={{
              margin: "0 0 24px",
              fontSize: "clamp(24px, 3.5vw, 32px)",
              fontWeight: 800,
              color: PRIMARY,
            }}
          >
            Self-Help Guides
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            {/* Guide 1: Freeze Your Credit */}
            <GuideCard
              icon={<Lock size={26} color={WHITE} strokeWidth={2} />}
              title="How to Freeze Your Credit"
              accentColor="#0F766E"
            >
              <p
                style={{
                  margin: "0 0 24px",
                  fontSize: 18,
                  color: "#374151",
                  lineHeight: 1.65,
                }}
              >
                A credit freeze prevents anyone from opening new credit accounts
                in your name. It is{" "}
                <strong style={{ color: PRIMARY }}>FREE</strong> and does not
                affect your credit score.
              </p>

              <GuideStep number={1}>
                <strong>Equifax:</strong> Call{" "}
                <TelLink number="1-800-349-9960" /> or visit{" "}
                <ExtLink
                  href="equifax.com/personal/credit-report-services"
                  label="equifax.com"
                />
              </GuideStep>
              <GuideStep number={2}>
                <strong>Experian:</strong> Call{" "}
                <TelLink number="1-888-397-3742" /> or visit{" "}
                <ExtLink
                  href="experian.com/freeze"
                  label="experian.com/freeze"
                />
              </GuideStep>
              <GuideStep number={3}>
                <strong>TransUnion:</strong> Call{" "}
                <TelLink number="1-888-909-8872" /> or visit{" "}
                <ExtLink
                  href="transunion.com/credit-freeze"
                  label="transunion.com/credit-freeze"
                />
              </GuideStep>

              <Tip>
                You can temporarily lift the freeze when you need to apply for
                credit — then freeze it again when you are done.
              </Tip>
            </GuideCard>

            {/* Guide 2: Check If Email Was Leaked */}
            <GuideCard
              icon={<Globe size={26} color={WHITE} strokeWidth={2} />}
              title="Check If Your Email Was Leaked"
              accentColor={BLUE}
            >
              <GuideStep number={1}>
                Go to{" "}
                <ExtLink
                  href="haveibeenpwned.com"
                  label="haveibeenpwned.com"
                />
              </GuideStep>
              <GuideStep number={2}>Enter your email address.</GuideStep>
              <GuideStep number={3}>
                If your email appears in a data breach,{" "}
                <strong>change that password immediately.</strong>
              </GuideStep>
              <GuideStep number={4}>
                Use a <strong>different password</strong> for every account —
                never reuse the same password.
              </GuideStep>
            </GuideCard>

            {/* Guide 3: Two-Factor Authentication */}
            <GuideCard
              icon={<Shield size={26} color={WHITE} strokeWidth={2} />}
              title="How to Set Up Two-Factor Authentication"
              accentColor={PURPLE}
            >
              <div
                style={{
                  backgroundColor: "#F5F3FF",
                  border: "1px solid #C4B5FD",
                  borderRadius: 8,
                  padding: "16px 20px",
                  marginBottom: 24,
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 12,
                }}
                role="note"
              >
                <Info
                  size={22}
                  color={PURPLE}
                  style={{ flexShrink: 0, marginTop: 2 }}
                  aria-hidden="true"
                />
                <p
                  style={{
                    margin: 0,
                    fontSize: 18,
                    color: "#4C1D95",
                    lineHeight: 1.65,
                  }}
                >
                  <strong>Two-factor authentication (2FA)</strong> is like
                  having two locks on your door. Even if someone steals your
                  password, they still can&apos;t get in without your phone.
                </p>
              </div>

              <p
                style={{
                  margin: "0 0 16px",
                  fontSize: 18,
                  fontWeight: 700,
                  color: PRIMARY,
                }}
              >
                How to enable it:
              </p>

              {[
                {
                  where: "Email (Gmail / Yahoo)",
                  path: "Go to Account Settings → Security → 2-Step Verification",
                },
                {
                  where: "Facebook",
                  path: "Settings → Security and Login → Two-Factor Authentication",
                },
                {
                  where: "Your Bank",
                  path: 'Look for "Security Settings" — call your bank if you need help',
                },
              ].map(({ where, path }) => (
                <div
                  key={where}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 14,
                    marginBottom: 14,
                  }}
                >
                  <CheckCircle
                    size={22}
                    color={PURPLE}
                    strokeWidth={2}
                    style={{ flexShrink: 0, marginTop: 2 }}
                    aria-hidden="true"
                  />
                  <p
                    style={{
                      margin: 0,
                      fontSize: 18,
                      color: "#374151",
                      lineHeight: 1.6,
                    }}
                  >
                    <strong style={{ color: PRIMARY }}>{where}:</strong> {path}
                  </p>
                </div>
              ))}

              <Tip>
                Choose <strong>&ldquo;text message&rdquo;</strong> as your 2FA
                method — it&apos;s the easiest option for most people.
              </Tip>
            </GuideCard>
          </div>
        </section>
      </main>

      {/* ── Footer strip ──────────────────────────────────────────────────────── */}
      <div
        style={{
          backgroundColor: "#ECFDF5",
          borderTop: "2px solid #059669",
          padding: "20px 24px",
          textAlign: "center",
        }}
        role="note"
      >
        <p
          style={{
            margin: 0,
            fontSize: 18,
            color: "#065F46",
            fontWeight: 600,
            maxWidth: 800,
            marginInline: "auto",
          }}
        >
          Remember: A legitimate government agency, bank, or business will{" "}
          <strong>never</strong> ask you to pay with gift cards, wire transfers,
          or cryptocurrency.
        </p>
      </div>
    </div>
  );
}
