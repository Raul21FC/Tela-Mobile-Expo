import { Image } from 'expo-image';
import { Platform, StyleSheet, Text} from 'react-native';

import { Collapsible } from '@/components/ui/collapsible';
import { ExternalLink } from '@/components/external-link';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

export default function TabTwoScreen() {
  return (
    
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#4a148c' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="chevron.left.forwardslash.chevron.right"
          style={styles.headerImage}
        />
        
      }>
        <Text style={[styles.etecIta]}>
                ETEC DE ITANHAÉM
        </Text>

      <ThemedView style={[styles.titleContainer, styles.containerBorda]}>
        <ThemedText
          type="title"
          style={{
            fontFamily: Fonts.rounded,
          }}>
          2º ano
        </ThemedText>
        
      </ThemedView>

      <ThemedText style={[styles.certificadoBorda]}><Text style={[styles.sublinhado]}>Certificado</Text>:{"\n"} Desenvolvedor de aplicações web e mobile.</ThemedText>
      
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({

  headerImage: {
    color: '#6a1b9a',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },

  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },

  containerBorda: {
    padding: 20,
    height: 80,
    alignItems: 'center',
    borderColor: '#d500f9',
    backgroundColor: '#7b1fa2',
    borderRadius: 20,
    borderLeftWidth: 10,
  },

  certificadoBorda: {
    padding: 20,
    height: 110,
    alignItems: 'center',
    borderColor: '#ea80fc',
    borderRadius: 20,
    borderLeftWidth: 10,
  },

  etecIta: {
    fontSize:30,
    marginBottom: 15,
    color: '#141bdd',
  },

  sublinhado: {
    textDecorationLine: 'underline',
    fontWeight: 'bold',
  },

});