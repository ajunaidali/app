import React from 'react';
import { View,Image, Text,StyleSheet } from 'react-native';
export default function Exaple() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#e8ecf4' }}>
      <View style={styles.container}>
      <View style={styles.header}>
        <Image
        source={require('./assets/logo.png')}
          style={styles.headerImg}
          alt="logo"
        />
        <Text style={styles.title}>Sign in to My App</Text>

      </View>
      </View>
    </SafeAreaView> 
  );
}
const styles = StyleSheet.create({
  container: {
    padding: 24,
    flex: 1,
  },
  header: {
    marginVertical: 36,
  },
  headerImg: {
    width: 80,
    height: 80,
    alignSelf: 'center',
    marginBottom: 36,
  },
  title: {
    fontSize: 27,
    fontWeight: '700',
    color: '#lelele',
    marginBottom: 6,
    textAlign: 'center',
  },
});