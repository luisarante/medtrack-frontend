import { View, Text, TouchableOpacity, Image } from 'react-native';
import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';

export function Header() {
  return (
    <View className="flex-row items-center bg-card p-4 border-b border-border-light justify-between">
      {/* Ícone de Pílula (Logo) */}
      <View className="w-10 h-10 items-center justify-center rounded-full bg-highlight">
        <MaterialCommunityIcons name="pill" size={24} color="#E8521A" />
      </View>
      
      {/* Título do App */}
      <Text className="text-text-primary text-lg font-bold flex-1 ml-3">
        MedTrack
      </Text>
      
      {/* Ações (Notificação e Perfil) */}
      <View className="flex-row gap-2">
        <TouchableOpacity className="items-center justify-center rounded-full w-10 h-10 bg-background">
          <MaterialIcons name="notifications-none" size={24} color="#1A1A2E" />
        </TouchableOpacity>
        
        {/* Usando uma imagem genérica como placeholder de perfil */}
        <Image 
          source={{ uri: 'https://i.pravatar.cc/150?img=11' }} 
          className="w-10 h-10 rounded-full border-2 border-highlight"
        />
      </View>
    </View>
  );
}