import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../context/AuthContext';
import Layout from '../../components/common/Layout';
import api from '../../services/api';
import { colors } from '../../utils/colors';
import { borderRadius, spacing } from '../../utils/spacing';
import { shadows } from '../../styles/mobileTheme';

export default function ResidentDashboardScreen() {
  const { user, household } = useAuth();
  const [totalPoints, setTotalPoints] = useState(0);

  useEffect(() => {
    fetchPoints();
  }, []);

  const fetchPoints = async () => {
    try {
      const res = await api.get('/garbage/incentives');
      setTotalPoints(res.data.totalPoints);
    } catch (err) {
      console.log('Error fetching points:', err);
    }
  };

  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return 'Good Morning';
    if (hours < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <Layout title="Home" subtitle="Your dashboard">
      <View style={styles.container}>
        <LinearGradient
          colors={[colors.primaryDark, colors.primary, '#40916c']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.welcomeBanner}
        >
          <View style={styles.welcomeTop}>
            <View>
              <Text style={styles.welcomeGreeting}>{getGreeting()}</Text>
              <Text style={styles.welcomeName}>{user?.name?.split(' ')[0]}!</Text>
            </View>
            <View style={styles.welcomePoints}>
              <MaterialCommunityIcons name="star-four-points" size={16} color="#fef3c7" />
              <Text style={styles.welcomePointsText}>{totalPoints} pts</Text>
            </View>
          </View>
          {household ? (
            <View style={styles.welcomeMeta}>
              <MaterialCommunityIcons name="home-outline" size={14} color="rgba(255,255,255,0.8)" />
              <Text style={styles.welcomeMetaText}>
                {household.id} · {household.ward}
              </Text>
            </View>
          ) : null}
        </LinearGradient>

        {/* Environmental Tips Section */}
        <View style={styles.tipsContainer}>
          <View style={styles.tipCard}>
            <View style={[styles.tipIconBg, { backgroundColor: '#d8f3dc' }]}>
              <MaterialCommunityIcons name="leaf" size={20} color="#2d6a4f" />
            </View>
            <Text style={styles.tipTitle}>Composting Tip</Text>
            <Text style={styles.tipDesc}>Kitchen waste can be composted at home to create nutrient-rich soil for your garden.</Text>
            <Text style={[styles.tipFooter, { color: '#2d6a4f' }]}>Reduces landfill by 30%</Text>
          </View>

          <View style={styles.tipCard}>
            <View style={[styles.tipIconBg, { backgroundColor: '#eff6ff' }]}>
              <MaterialCommunityIcons name="recycle" size={20} color="#1d4ed8" />
            </View>
            <Text style={styles.tipTitle}>Reduce & Reuse</Text>
            <Text style={styles.tipDesc}>Before discarding, consider if items can be repaired, donated, or repurposed.</Text>
            <Text style={[styles.tipFooter, { color: '#1d4ed8' }]}>Save money & resources</Text>
          </View>

          <View style={styles.tipCard}>
            <View style={[styles.tipIconBg, { backgroundColor: '#fef3c7' }]}>
              <MaterialCommunityIcons name="star" size={20} color="#b45309" />
            </View>
            <Text style={styles.tipTitle}>Earn More Points</Text>
            <Text style={styles.tipDesc}>Segregate your waste properly to earn 5 bonus green points per report!</Text>
            <Text style={[styles.tipFooter, { color: '#b45309' }]}>+5 pts for segregated waste</Text>
          </View>
        </View>

        {/* Waste Segregation Guide */}
        <View style={styles.guideCard}>
          <View style={styles.guideHeader}>
            <MaterialCommunityIcons name="recycle" size={20} color="#2d6a4f" />
            <Text style={styles.guideTitle}>Waste Segregation Guide</Text>
          </View>

          <View style={styles.guideGrid}>
            <View style={[styles.guideBox, { backgroundColor: '#e8f5e9', borderColor: '#c8e6c9' }]}>
              <View style={styles.guideBoxHeader}>
                <MaterialCommunityIcons name="leaf" size={16} color="#2e7d32" />
                <Text style={[styles.guideBoxTitle, { color: '#2e7d32' }]}>Biodegradable</Text>
              </View>
              <Text style={[styles.guideListText, { color: '#2e7d32' }]}>
                • Food scraps & peels{'\n'}• Garden leaves{'\n'}• Paper napkins{'\n'}• Tea/Coffee grounds
              </Text>
            </View>

            <View style={[styles.guideBox, { backgroundColor: '#eff6ff', borderColor: '#bfdbfe' }]}>
              <View style={styles.guideBoxHeader}>
                <MaterialCommunityIcons name="recycle" size={16} color="#1d4ed8" />
                <Text style={[styles.guideBoxTitle, { color: '#1d4ed8' }]}>Recyclable</Text>
              </View>
              <Text style={[styles.guideListText, { color: '#1d4ed8' }]}>
                • Plastic bottles & bags{'\n'}• Paper & cardboard{'\n'}• Glass jars{'\n'}• Metal cans
              </Text>
            </View>

            <View style={[styles.guideBox, { backgroundColor: '#ffebee', borderColor: '#ffcdd2' }]}>
              <View style={styles.guideBoxHeader}>
                <MaterialCommunityIcons name="alert-circle" size={16} color="#c62828" />
                <Text style={[styles.guideBoxTitle, { color: '#c62828' }]}>Hazardous</Text>
              </View>
              <Text style={[styles.guideListText, { color: '#c62828' }]}>
                • Batteries & electronics{'\n'}• Paints & chemicals{'\n'}• Light bulbs{'\n'}• Medical waste
              </Text>
            </View>

            <View style={[styles.guideBox, { backgroundColor: '#fef3c7', borderColor: '#fde68a' }]}>
              <View style={styles.guideBoxHeader}>
                <MaterialCommunityIcons name="trash-can" size={16} color="#b45309" />
                <Text style={[styles.guideBoxTitle, { color: '#b45309' }]}>Mixed / General</Text>
              </View>
              <Text style={[styles.guideListText, { color: '#b45309' }]}>
                • Diapers & pads{'\n'}• Broken ceramics{'\n'}• Styrofoam pieces{'\n'}• Composite packs
              </Text>
            </View>
          </View>
        </View>
      </View>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 40,
  },
  welcomeBanner: {
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    marginBottom: spacing.xl,
    ...shadows.md,
  },
  welcomeTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  welcomeGreeting: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },
  welcomeName: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.textInverse,
    marginTop: 2,
  },
  welcomePoints: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: borderRadius.full,
  },
  welcomePointsText: {
    color: colors.textInverse,
    fontSize: 14,
    fontWeight: '700',
  },
  welcomeMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(255,255,255,0.2)',
  },
  welcomeMetaText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
    fontWeight: '500',
  },
  tipsContainer: {
    flexDirection: 'column',
    gap: 16,
    marginBottom: 24,
  },
  tipCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e7e5e4',
    padding: 20,
  },
  tipIconBg: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1c1917',
    marginBottom: 6,
  },
  tipDesc: {
    fontSize: 13,
    lineHeight: 18,
    color: '#57534e',
    marginBottom: 12,
  },
  tipFooter: {
    fontSize: 12,
    fontWeight: '600',
  },
  guideCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e7e5e4',
    padding: 20,
  },
  guideHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  guideTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1c1917',
  },
  guideGrid: {
    flexDirection: 'column',
    gap: 12,
  },
  guideBox: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  guideBoxHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  guideBoxTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  guideListText: {
    fontSize: 13,
    lineHeight: 18,
  },
});
