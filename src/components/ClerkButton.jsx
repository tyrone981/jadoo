import { SignInButton, SignOutButton, UserButton, SignedIn, SignedOut,SignUpButton } from '@clerk/nextjs';

export function ClerkButton() {
  return (
    <div>
      <SignedIn>
        <UserButton />
      </SignedIn>
      <SignedOut>
        <SignInButton />
        <SignUpButton />
      </SignedOut>
    </div>
  );
}
