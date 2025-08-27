import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { COLORS, SIZES, SHADOWS } from '../theme/theme';
import Ionicons from 'react-native-vector-icons/Ionicons';

const ProfileScreen = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      
      {/* Header */}
      <View style={styles.header}>
        <Image
          source={{ uri: 'https://randomuser.me/api/portraits/men/32.jpg' }}
          style={styles.avatar}
        />
        <Text style={styles.name}>John Doe</Text>
        <Text style={styles.email}>john.doe@example.com</Text>
      </View>

      {/* Stats / Quick Info */}
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Orders</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>5</Text>
          <Text style={styles.statLabel}>Wishlist</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>3</Text>
          <Text style={styles.statLabel}>Coupons</Text>
        </View>
      </View>

      {/* Options */}
      <View style={styles.card}>
        <TouchableOpacity style={styles.option}>
          <Ionicons name="cart-outline" size={22} color={COLORS.text} />
          <Text style={styles.optionText}>My Orders</Text>
          <Ionicons name="chevron-forward-outline" size={22} color={COLORS.muted} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.option}>
          <Ionicons name="heart-outline" size={22} color={COLORS.text} />
          <Text style={styles.optionText}>Wishlist</Text>
          <Ionicons name="chevron-forward-outline" size={22} color={COLORS.muted} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.option}>
          <Ionicons name="settings-outline" size={22} color={COLORS.text} />
          <Text style={styles.optionText}>Settings</Text>
          <Ionicons name="chevron-forward-outline" size={22} color={COLORS.muted} />
        </TouchableOpacity>
      </View>

      {/* Logout / Footer */}
      <TouchableOpacity style={styles.logoutButton}>
        <Ionicons name="log-out-outline" size={22} color={COLORS.white} />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  
  header: { 
    alignItems: 'center', 
    padding: SIZES.padding * 2, 
    backgroundColor: COLORS.white, 
    ...SHADOWS.medium,
    borderBottomLeftRadius: SIZES.borderRadius * 1.5,
    borderBottomRightRadius: SIZES.borderRadius * 1.5,
    marginBottom: SIZES.padding
  },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 12 },
  name: { fontSize: SIZES.fontLarge, fontWeight: 'bold', color: COLORS.text },
  email: { fontSize: SIZES.fontSmall, color: COLORS.muted },

  statsRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-around', 
    marginHorizontal: SIZES.padding, 
    marginBottom: SIZES.padding 
  },
  statBox: { 
    backgroundColor: COLORS.white, 
    padding: SIZES.padding, 
    flex: 1, 
    marginHorizontal: 5,
    alignItems: 'center', 
    borderRadius: SIZES.borderRadius,
    ...SHADOWS.small
  },
  statNumber: { fontSize: SIZES.fontLarge, fontWeight: 'bold', color: COLORS.primary },
  statLabel: { fontSize: SIZES.fontSmall, color: COLORS.muted, marginTop: 2 },

  card: { 
    backgroundColor: COLORS.white, 
    marginHorizontal: SIZES.padding, 
    borderRadius: SIZES.borderRadius, 
    ...SHADOWS.small,
    paddingVertical: 8,
    marginBottom: SIZES.padding
  },
  option: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: SIZES.padding, 
    borderBottomWidth: 0.5, 
    borderBottomColor: COLORS.lightGray 
  },
  optionText: { flex: 1, marginLeft: 12, fontSize: SIZES.fontMedium, color: COLORS.text },

  logoutButton: {
    flexDirection: 'row',
    backgroundColor: COLORS.error,
    marginHorizontal: SIZES.padding,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    justifyContent: 'center',
    alignItems: 'center'
  },
  logoutText: { color: COLORS.white, fontWeight: 'bold', marginLeft: 8, fontSize: SIZES.fontMedium }
});

export default ProfileScreen;
