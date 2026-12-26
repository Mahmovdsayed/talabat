import { useAuth } from "@/hooks/useAuth";
import { useCountry } from "@/hooks/useCountry";
import { Redirect } from "expo-router";

export default function Index() {
  const { selectedCountry } = useCountry();
  const { isAuthenticated } = useAuth();

  if (!selectedCountry) {
    return <Redirect href="/onboarding/country" />;
  }

  if (!isAuthenticated) {
    return <Redirect href="/onboarding/auth" />;
  }

  return <Redirect href="/(tabs)/home" />;
}
