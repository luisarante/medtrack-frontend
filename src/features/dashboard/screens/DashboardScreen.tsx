import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '../components/Header';
import { WelcomeSection } from '../components/WelcomeSection';

export function DashboardScreen() {
  return (
    // SafeAreaView protege o conteúdo das bordas do sistema (notch, status bar)
    <SafeAreaView className="flex-1 bg-background">
      <Header />
      
      {/* ScrollView permite rolar a tela se o conteúdo passar do tamanho */}
      <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false}>
        
        <WelcomeSection 
          userName="João" 
          dateString="Segunda-feira, 22 de Maio" 
        />
        
        {/* Os próximos componentes entrarão aqui 👇 */}
        
      </ScrollView>
    </SafeAreaView>
  );
}