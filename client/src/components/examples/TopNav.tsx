import TopNav from '../TopNav';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function TopNavExample() {
  return (
    <ThemeProvider>
      <TopNav onSearch={(q) => console.log('Search:', q)} />
    </ThemeProvider>
  );
}
