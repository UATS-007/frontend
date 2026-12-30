import { Logout05Icon, UserIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { GoogleLogin, googleLogout, type CredentialResponse } from '@react-oauth/google';
import { useRef, useState } from 'react';
import { useTheme } from '@/hooks/useTheme';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { useGoogleOneTapLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';

type GoogleUser = {
  email: string;
  name: string;
  picture?: string;
};

export const UserMenu = () => {
  const [user, setUser] = useState<GoogleUser | null>(null);
  const [open, setOpen] = useState(false);
  const [signedOut, setSignedOut] = useState(false);
  const signingOut = useRef(false);
  const { mode } = useTheme();

  const handleSuccess = ({ credential }: CredentialResponse) => {
    if (!credential) return;
    setUser(jwtDecode<GoogleUser>(credential));
    setOpen(false);
  };

  const handleSignOut = () => {
    googleLogout();
    signingOut.current = true;
  };

  const handleOpenChangeComplete = (isOpen: boolean) => {
    if (isOpen || !signingOut.current) return;
    signingOut.current = false;
    setUser(null);
    setSignedOut(true);
  };

  useGoogleOneTapLogin({
    onSuccess: handleSuccess,
    disabled: !!user || signedOut,
    onError: () => {
      console.log('Login Failed');
    },
  });

  return (
    <DropdownMenu
      modal={false}
      open={open}
      onOpenChange={setOpen}
      onOpenChangeComplete={handleOpenChangeComplete}
    >
      <DropdownMenuTrigger
        aria-label="Account menu"
        render={
          <Button
            variant="outline"
            size="icon"
            className="cursor-pointer rounded-full border-foreground/70 text-foreground hover:bg-muted"
          />
        }
      >
        {user?.picture ? (
          <img
            src={user.picture}
            referrerPolicy="no-referrer"
            className="size-full rounded-full object-cover"
          />
        ) : (
          <HugeiconsIcon icon={UserIcon} className="size-5" />
        )}
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" sideOffset={8} className="w-auto min-w-56">
        {user ? (
          <DropdownMenuGroup>
            <DropdownMenuLabel className="max-w-64">
              <span className="block truncate text-lg text-foreground">{user.name}</span>
              <span className="block truncate font-serif text-sm">{user.email}</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="mt-0" />
            <DropdownMenuItem onClick={handleSignOut}>
              <HugeiconsIcon icon={Logout05Icon} aria-hidden="true" className="size-4.5" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuGroup>
        ) : (
          <DropdownMenuGroup>
            <DropdownMenuLabel tabIndex={0} className="outline-none">
              You are not signed in
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="mt-0" />
            <GoogleLogin
              theme={mode === 'dark' ? 'filled_black' : 'outline'}
              shape="pill"
              size="large"
              text="signin_with"
              logo_alignment="left"
              width={220}
              containerProps={{ className: 'm-1.5 w-[220px] scheme-light' }}
              onSuccess={handleSuccess}
              onError={() => {
                console.log('error');
              }}
            />
          </DropdownMenuGroup>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
