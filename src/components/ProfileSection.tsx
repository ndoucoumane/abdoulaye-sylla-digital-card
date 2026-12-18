import { profile } from '../config/profile.ts';

function Avatar() {
  if (profile.photo) {
    return (
      <img
        src={`${import.meta.env.BASE_URL}${profile.photo}`}
        alt={`Photo de ${profile.fullName}`}
        width={224}
        height={224}
        className="h-full w-full rounded-full object-cover"
      />
    );
  }

  const initials = `${profile.firstName[0]}${profile.lastName[0]}`;
  return (
    <div
      className="flex h-full w-full items-center justify-center rounded-full bg-escale-mist text-3xl font-semibold tracking-wide text-escale-green"
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}

export function ProfileSection() {
  return (
    <section aria-labelledby="profile-name" className="-mt-16 px-6 text-center">
      <div className="relative mx-auto h-28 w-28 rounded-full bg-white p-1 shadow-[0_6px_20px_-8px_rgba(6,61,39,0.35)]">
        <div className="h-full w-full rounded-full ring-1 ring-escale-gold/60 ring-offset-2 ring-offset-white">
          <Avatar />
        </div>
      </div>

      <h1 id="profile-name" className="mt-5 text-[1.75rem] leading-tight font-bold tracking-tight text-escale-deep">
        {profile.fullName}
      </h1>
      <p className="mt-1.5 text-base font-medium text-escale-green">{profile.jobTitle}</p>

      <div className="mt-3 flex items-center justify-center gap-3" aria-hidden="true">
        <span className="h-px w-8 bg-escale-gold/60" />
        <span className="text-xs font-semibold tracking-[0.28em] text-escale-gold-dark">
          {profile.company.name}
        </span>
        <span className="h-px w-8 bg-escale-gold/60" />
      </div>
      <p className="sr-only">Entreprise : {profile.company.name}</p>

      {profile.bio && (
        <p className="mx-auto mt-5 max-w-sm text-[0.95rem] leading-relaxed text-escale-slate">{profile.bio}</p>
      )}
    </section>
  );
}
