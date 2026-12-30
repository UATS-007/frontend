import { GoogleLogin, useGoogleOneTapLogin, type CredentialResponse } from '@react-oauth/google';
import { Navigate, useNavigate } from 'react-router-dom';
import { PATH_HOME, PATH_LOGIN_FAILED } from '@/constants/routes';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';

export function LoginPage() {
  const navigate = useNavigate();
  const { user, signedOut, signIn } = useAuth();
  const { mode } = useTheme();

  const handleLoginFailed = () => {
    navigate(PATH_LOGIN_FAILED);
  };

  const handleSuccess = async ({ credential }: CredentialResponse) => {
    if (!credential) return;

    const signedIn = await signIn(credential);
    if (!signedIn) {
      handleLoginFailed();
      return;
    }

    navigate(PATH_HOME);
  };

  useGoogleOneTapLogin({
    onSuccess: handleSuccess,
    disabled: !!user || signedOut,
    onError: handleLoginFailed,
  });

  if (user) {
    return <Navigate to={PATH_HOME} replace />;
  }

  return (
    <div className="bg-background text-foreground flex min-h-screen flex-col">
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 py-8">
        <section className="flex w-full max-w-md flex-col items-center gap-4 text-center">
          <h1 className="font-heading text-primary text-4xl font-semibold">Year by Year</h1>
          <p className="text-muted-foreground">Sign in with Google to continue</p>
          <GoogleLogin
            theme={mode === 'dark' ? 'filled_black' : 'outline'}
            shape="pill"
            size="large"
            text="signin_with"
            logo_alignment="left"
            width={220}
            containerProps={{
              className:
                'w-[220px] scheme-light empty:rounded-full empty:border empty:border-border/50 empty:bg-card [&>div]:grid [&>div>*]:[grid-area:1/1]',
            }}
            onSuccess={handleSuccess}
            onError={handleLoginFailed}
          />
        </section>
      </div>
    </div>
  );
}
