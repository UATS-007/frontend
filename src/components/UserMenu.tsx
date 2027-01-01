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
import { useNavigate } from 'react-router-dom';
import { PATH_LOGIN, PATH_LOGIN_FAILED } from '@/constants/routes';
import { useAuth } from '@/hooks/useAuth';

export const UserMenu = () => {
  const navigate = useNavigate();
  const { user, signedOut, signIn, signOut } = useAuth();

  const [open, setOpen] = useState(false);
  const signingOut = useRef(false);
  const { mode } = useTheme();

  const handleLoginFailed = () => {
    setOpen(false);
    navigate(PATH_LOGIN_FAILED);
  };

  const handleSuccess = async ({ credential }: CredentialResponse) => {
    if (!credential) return;

    const signedIn = await signIn(credential);
    if (!signedIn) {
      handleLoginFailed();
      return;
    }

    setOpen(false);
  };

  const handleSignOut = () => {
    googleLogout();
    signingOut.current = true;
  };

  const handleOpenChangeComplete = (isOpen: boolean) => {
    if (isOpen || !signingOut.current) return;
    signingOut.current = false;
    signOut();
    navigate(PATH_LOGIN);
  };

  useGoogleOneTapLogin({
    onSuccess: handleSuccess,
    disabled: !!user || signedOut,
    onError: handleLoginFailed,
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
            className="border-foreground/70 text-foreground hover:bg-muted cursor-pointer rounded-full"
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
              <span className="text-foreground block truncate text-sm font-medium">
                {user.name}
              </span>
              <span className="block truncate text-sm">{user.email}</span>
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
              containerProps={{
                className:
                  'm-1.5 w-[220px] scheme-light empty:rounded-full empty:border empty:border-border/50 empty:bg-card [&>div]:grid [&>div>*]:[grid-area:1/1]',
              }}
              onSuccess={handleSuccess}
              onError={handleLoginFailed}
            />
          </DropdownMenuGroup>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
