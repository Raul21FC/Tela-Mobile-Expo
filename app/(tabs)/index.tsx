import React from 'react';
import { Image, ScrollView, StyleSheet, Text } from "react-native";

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.centro}>

      <Text style={[styles.etecIta]}>
        ETEC DE ITANHAÉM
      </Text>

      <Image 
        style={[styles.cpsLogo]}
        source={{uri:'https://imgs.search.brave.com/aidv7CsNLPxO2ZTuDK8H5BxyC6WaFqE4-un5NL81Ru4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ia3Bz/aXRlY3BzbmV3LmJs/b2IuY29yZS53aW5k/b3dzLm5ldC91cGxv/YWRzaXRlY3BzL3Np/dGVzLzEvMjAyMi8w/OC9jcHMtbG9nby1p/ZGVudGlkYWRlLmpw/Zw'}}  
      />

      <Text style={[styles.InfoTec, styles.corRoxo, styles.containerBorda, styles.sublinhado]}>
        Informática p/ Internet
      </Text>

      <Image 
        style={[styles.socrates]}
        source={{uri:'https://imgs.search.brave.com/AWqmJ2rstuWQTO1dwjSXmNUzZJoO2H0UbHLZpSjJQIs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2Y0LzMw/LzVjL2Y0MzA1YzBm/NTExMzBlMDQzM2M1/OTliYjBjYjFmODRi/LmpwZw'}}  
      />

      <Text style={[styles.textSocrates]}>
        "Democracia Corithiana"
      </Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  etecIta: {
    fontSize:30,
    marginBottom: 15,
    color: '#ffffff',
  },

  cpsLogo: {
    width: 300,
    height: 100,
    marginBottom: 15,
    borderRadius: 5,
  },

  socrates: {
    width: 350,
    height: 500,
    marginBottom: 30,
    borderColor: '#ffffff',
    borderWidth: 1,
    borderRadius: 30,
  },

  textSocrates: {
    fontSize: 20,
    color: '#ffffff',
  },

  centro: {
    padding: 40,
    alignItems: 'center',
  },

  containerBorda: {
    padding: 30,
    height: 100,
    alignItems: 'center',
    borderColor: '#6b2a6f',
    backgroundColor: '#000000',
    borderWidth: 1,
    borderRadius: 20,
    borderLeftWidth: 6,
  },

  InfoTec: {
    fontSize: 20,
    marginBottom: 10,
  },

  corRoxo: { 
    color: '#9B59B6' 
  },
  
  sublinhado: {
    textDecorationLine: 'underline',
  },

});


