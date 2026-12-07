import { office } from "@/content/site";
import { B, L } from "./L";
import { RequestForm } from "./RequestForm";

function Pending() {
  return (
    <span className="text-white/85">
      <L en="To be updated" ta="விரைவில் புதுப்பிக்கப்படும்" />
    </span>
  );
}

export function Request() {
  return (
    <section id="request" className="bg-accent text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-20 lg:px-8 lg:py-24">
        <div>
          <h2 className="display text-3xl font-bold sm:text-4xl lg:text-5xl">
            <L en="Raise a request" ta="கோரிக்கை அனுப்ப" />
          </h2>
          <p className="measure mt-5 text-white/90">
            <L
              en="Patta, roads, water, wildlife, pensions, a school that needs help: send it here and it goes to the MLA's office. You will get a reference number to quote when you follow up."
              ta="பட்டா, சாலை, குடிநீர், வனவிலங்கு, ஓய்வூதியம், உதவி தேவைப்படும் பள்ளி: இங்கே அனுப்புங்கள், சட்டமன்ற உறுப்பினர் அலுவலகத்துக்குச் சேரும். தொடர்ந்து விசாரிக்க ஒரு குறிப்பு எண் வழங்கப்படும்."
            />
          </p>

          <dl className="mt-10 grid gap-5 border-t border-white/25 pt-6 text-[0.98rem]">
            <div>
              <dt className="text-sm font-semibold text-saffron-wash">
                <L en="Office" ta="அலுவலகம்" />
              </dt>
              <dd className="mt-0.5">{office.address ? <B t={office.address} /> : <Pending />}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-saffron-wash">
                <L en="Phone" ta="தொலைபேசி" />
              </dt>
              <dd className="tnum mt-0.5">
                {office.phone ? (
                  <a href={`tel:${office.phone.replace(/\s/g, "")}`} className="text-white underline">
                    {office.phone}
                  </a>
                ) : (
                  <Pending />
                )}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-saffron-wash">
                <L en="Email" ta="மின்னஞ்சல்" />
              </dt>
              <dd className="mt-0.5">
                {office.email ? (
                  <a href={`mailto:${office.email}`} className="text-white underline">
                    {office.email}
                  </a>
                ) : (
                  <Pending />
                )}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-saffron-wash">
                <L en="Public hours" ta="பொதுமக்கள் சந்திப்பு நேரம்" />
              </dt>
              <dd className="mt-0.5">{office.hours ? <B t={office.hours} /> : <Pending />}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-[var(--radius-ui)] border-t-[6px] border-saffron bg-white p-5 text-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.5)] sm:p-8">
          <RequestForm />
        </div>
      </div>
    </section>
  );
}
