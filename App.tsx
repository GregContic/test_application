import { SafeAreaProvider } from 'react-native-safe-area-context';
import TripSummaryScreen from './src/screens/TripSummaryScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <TripSummaryScreen />
    </SafeAreaProvider>
  );
}
