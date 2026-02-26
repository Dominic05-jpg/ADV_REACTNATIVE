import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Image,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import SearchBar from '../components/SearchBar';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        
        <View style={styles.header}>
          <Text style={styles.userName}>Hey👋</Text>
          <Text style={styles.subText}>Nana is due for lunch in 20m</Text>
        </View>

        <View style={styles.searchContainer}>
          <SearchBar placeholder="Search 'Wet Food' or 'Vet'..." />
        </View>

        
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionLabel}>Your Cats</Text>
          <TouchableOpacity onPress={() => router.push('/orders')}>
            <Text style={styles.viewAll}>See all</Text>
          </TouchableOpacity>
        </View>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
          <TouchableOpacity style={styles.catMiniCard} onPress={() => router.push('/orders')}>
            <View style={styles.statusDot} />
            <Text style={styles.catEmoji}>🐈‍⬛</Text>
            <Text style={styles.catName}>Nana</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.catMiniCard} onPress={() => router.push('/orders')}>
            <View style={[styles.statusDot, { backgroundColor: '#FFD166' }]} />
            <Text style={styles.catEmoji}>🐈</Text>
            <Text style={styles.catName}>Mikey</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.addMiniCard} onPress={() => router.push('/orders')}>
            <Ionicons name="add" size={24} color="#999" />
          </TouchableOpacity>
        </ScrollView>

       
        <View style={styles.heroSection}>
          <View style={styles.heroTextContent}>
            <Text style={styles.heroTitle}>Keep 'em{"\n"}Hydrated</Text>
            <Text style={styles.heroBody}>Cats get 70% of their water from food. Try mixing in some broth!</Text>
            <TouchableOpacity style={styles.heroBtn}>
              <Text style={styles.heroBtnText}>Quick Tip</Text>
            </TouchableOpacity>
          </View>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=400&auto=format&fit=crop' }} 
            style={styles.heroImage} 
          />
        </View>

        
        <View style={styles.actionSection}>
          <TouchableOpacity style={styles.primaryAction} onPress={() => router.push('/orders')}>
            <View style={styles.iconCircle}>
              <Ionicons name="restaurant" size={26} color="#FFF" />
            </View>
            <View style={styles.actionTextWrapper}>
              <Text style={styles.actionTitle}>Manage Feedings</Text>
              <Text style={styles.actionSub}>Log meals and track counts</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#CCC" />
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FAFAFA' },
  scrollContent: { paddingBottom: 40 },
  header: {
    paddingHorizontal: 24,
    paddingTop: 30,
    paddingBottom: 15,
  },
  userName: { fontSize: 26, fontWeight: '900', color: '#1A1A1A', letterSpacing: -0.5 },
  subText: { fontSize: 14, color: '#666', marginTop: 4, fontWeight: '500' },

  searchContainer: { paddingHorizontal: 24, marginBottom: 25 },

  sectionHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 24, 
    marginBottom: 15 
  },
  sectionLabel: { fontSize: 18, fontWeight: '800', color: '#333' },
  viewAll: { fontSize: 13, fontWeight: '600', color: '#FF9F1C' },
  
  horizontalScroll: { paddingLeft: 24, paddingRight: 10 },
  catMiniCard: {
    width: 95,
    height: 115,
    backgroundColor: '#FFF',
    borderRadius: 22,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0F0F0',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
  },
  statusDot: { position: 'absolute', top: 12, right: 12, width: 8, height: 8, borderRadius: 4, backgroundColor: '#06D6A0' },
  catEmoji: { fontSize: 34, marginBottom: 8 },
  catName: { fontSize: 13, fontWeight: '700', color: '#444' },
  addMiniCard: {
    width: 95,
    height: 115,
    borderRadius: 22,
    borderStyle: 'dashed',
    borderWidth: 1.5,
    borderColor: '#CCC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 24
  },

  heroSection: {
    margin: 24,
    backgroundColor: '#011627',
    borderRadius: 30,
    flexDirection: 'row',
    padding: 22,
    elevation: 4,
  },
  heroTextContent: { flex: 1, justifyContent: 'center' },
  heroTitle: { color: '#FDFFFC', fontSize: 24, fontWeight: '900', lineHeight: 28 },
  heroBody: { color: '#FDFFFC', fontSize: 13, opacity: 0.7, marginTop: 10, lineHeight: 18 },
  heroBtn: { backgroundColor: '#FF9F1C', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 10, alignSelf: 'flex-start', marginTop: 15 },
  heroBtnText: { color: '#FFF', fontWeight: '800', fontSize: 11, textTransform: 'uppercase' },
  heroImage: { width: 110, height: 130, borderRadius: 20, marginLeft: 15 },

  actionSection: { paddingHorizontal: 24 },
  primaryAction: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  iconCircle: { width: 50, height: 50, borderRadius: 18, backgroundColor: '#FF9F1C', justifyContent: 'center', alignItems: 'center' },
  actionTextWrapper: { flex: 1, marginLeft: 16 },
  actionTitle: { fontSize: 17, fontWeight: '800', color: '#1A1A1A' },
  actionSub: { fontSize: 13, color: '#888', marginTop: 2 },
});