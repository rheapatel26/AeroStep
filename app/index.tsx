import { Redirect } from 'expo-router';

export default function Index() {
  // Always start from onboarding; in a real app you'd check AsyncStorage for auth state
  return <Redirect href="/onboarding" />;
}
