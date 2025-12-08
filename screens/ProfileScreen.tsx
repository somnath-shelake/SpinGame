import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

const ProfileScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={28} color="#D1D5DB" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>My Profile</Text>
        <View style={{ width: 30 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* PROFILE SECTION */}
        <View style={styles.profileSection}>
          <View style={styles.avatarWrapper}>
            <View style={styles.avatar}>
              <MaterialIcons
                name="person"
                size={60}
                color="#9CA3AF"
              />
            </View>

            <TouchableOpacity style={styles.editBtn}>
              <MaterialIcons name="edit" size={18} color="#FFF" />
            </TouchableOpacity>
          </View>

          <Text style={styles.profileName}>Rohan Sharma</Text>
          <Text style={styles.profileEmail}>rohan.sharma@example.com</Text>
        </View>

        {/* STATS CARD */}
        <View style={styles.statsContainer}>
          <View style={styles.statsCard}>
            <View style={styles.statsItem}>
              <Text style={styles.statsLabel}>Total Won</Text>
              <Text style={[styles.statsValue, { color: "#2196F3" }]}>
                ₹25,480
              </Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.statsItem}>
              <Text style={styles.statsLabel}>Games Played</Text>
              <Text style={styles.statsValue}>152</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.statsItem}>
              <Text style={styles.statsLabel}>Referrals</Text>
              <Text style={styles.statsValue}>12</Text>
            </View>
          </View>
        </View>

        {/* SECTION 1 */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.row}>
            <View style={styles.rowLeft}>
              <MaterialIcons name="person" size={24} color="#D1D5DB" />
              <Text style={styles.rowText}>Account Details</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color="#9CA3AF" />
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          <TouchableOpacity style={styles.row}>
            <View style={styles.rowLeft}>
              <MaterialIcons name="security" size={24} color="#D1D5DB" />
              <Text style={styles.rowText}>Security Settings</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color="#9CA3AF" />
          </TouchableOpacity>
        </View>

        {/* SECTION 2 */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.row}>
            <View style={styles.rowLeft}>
              <MaterialIcons
                name="notifications"
                size={24}
                color="#D1D5DB"
              />
              <Text style={styles.rowText}>Notifications</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color="#9CA3AF" />
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          <TouchableOpacity style={styles.row}>
            <View style={styles.rowLeft}>
              <MaterialIcons name="share" size={24} color="#D1D5DB" />
              <Text style={styles.rowText}>Referral Code</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color="#9CA3AF" />
          </TouchableOpacity>
        </View>

        {/* LOGOUT */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.logoutRow}>
            <MaterialIcons name="logout" size={22} color="#F87171" />
            <Text style={styles.logoutText}>Log Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* BOTTOM NAV */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="home" size={26} color="#9CA3AF" />
          <Text style={styles.navLabel}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="casino" size={26} color="#9CA3AF" />
          <Text style={styles.navLabel}>Games</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItemActive}>
          <MaterialIcons
            name="person"
            size={26}
            color="#2196F3"
            style={{ fontWeight: "bold" }}
          />
          <Text style={styles.navLabelActive}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// --------------------
// STYLES
// --------------------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1D38",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    justifyContent: "space-between",
  },

  headerTitle: {
    color: "#FFF",
    fontSize: 18,
    fontFamily: "Merriweather",
    fontWeight: "700",
  },

  profileSection: {
    alignItems: "center",
    paddingTop: 20,
    paddingBottom: 10,
  },

  avatarWrapper: {
    position: "relative",
  },

  avatar: {
    height: 100,
    width: 100,
    borderRadius: 100,
    borderWidth: 4,
    borderColor: "#2196F3",
    backgroundColor: "#374151",
    justifyContent: "center",
    alignItems: "center",
  },

  editBtn: {
    position: "absolute",
    right: -5,
    bottom: -5,
    backgroundColor: "#2196F3",
    height: 32,
    width: 32,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
  },

  profileName: {
    color: "#FFF",
    fontSize: 22,
    fontFamily: "Merriweather",
    fontWeight: "700",
    marginTop: 10,
  },

  profileEmail: {
    color: "#9CA3AF",
    fontSize: 14,
  },

  statsContainer: {
    paddingHorizontal: 16,
    paddingTop: 14,
  },

  statsCard: {
    backgroundColor: "#1A365D",
    borderRadius: 14,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-around",
  },

  statsItem: {
    alignItems: "center",
  },

  statsLabel: {
    color: "#9CA3AF",
    fontSize: 12,
  },

  statsValue: {
    color: "#FFF",
    fontSize: 20,
    marginTop: 4,
    fontWeight: "700",
  },

  divider: {
    height: "100%",
    width: 1,
    backgroundColor: "#365380",
  },

  section: {
    backgroundColor: "#1A365D",
    borderRadius: 14,
    marginHorizontal: 16,
    marginBottom: 14,
  },

  row: {
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  rowDivider: {
    height: 1,
    backgroundColor: "#365380",
    marginHorizontal: 12,
  },

  rowLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  rowText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "500",
  },

  logoutRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
  },

  logoutText: {
    color: "#F87171",
    fontSize: 16,
    fontWeight: "600",
  },

  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#1A365D",
    paddingVertical: 10,
    flexDirection: "row",
    justifyContent: "space-around",
    borderTopWidth: 1,
    borderColor: "#365380",
  },

  navItem: {
    alignItems: "center",
  },

  navLabel: {
    color: "#9CA3AF",
    fontSize: 12,
  },

  navItemActive: {
    alignItems: "center",
  },

  navLabelActive: {
    color: "#2196F3",
    fontSize: 12,
    fontWeight: "700",
  },
});

export default ProfileScreen;
