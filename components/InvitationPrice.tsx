'use client';

import { useEffect, useState } from 'react';
import { INVITATIONS, formatPrice, isInvitationsLaunch } from '@/data/pricing';

export default function InvitationPrice({ initialLaunch }: { initialLaunch: boolean }) {
  const [launch, setLaunch] = useState(initialLaunch);

  useEffect(() => {
    setLaunch(isInvitationsLaunch());
  }, []);

  return (
    <div>
      <p className="flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1">
        <span className="font-serif text-4xl text-wine">
          {formatPrice(launch ? INVITATIONS.launchPrice : INVITATIONS.regularPrice)}
        </span>
        <span className="text-sm text-charcoal/70">jednorázově</span>
        {launch && (
          <span className="text-sm text-charcoal/70">
            běžná cena {formatPrice(INVITATIONS.regularPrice)}
          </span>
        )}
      </p>
      <p className="text-sm text-charcoal/70 mt-1">
        {launch && <>Zaváděcí cena platí do {INVITATIONS.launchUntilText}. </>}
        Pozvánky si můžete objednat samostatně i spolu s albem, v balíčku PREMIUM jsou v ceně.
      </p>
    </div>
  );
}
