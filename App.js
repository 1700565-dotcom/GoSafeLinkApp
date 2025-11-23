import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StyleSheet,
  Alert,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function App() {
  const [screen, setScreen] = useState("login");
  const [id, setId] = useState("");
  const [pass, setPass] = useState("");

  const hazards = [
    { id: "H1", type: "Flood", area: "Zone A", active: true },
    { id: "H2", type: "Landslide", area: "Brgy. San Roque", active: false },
    { id: "H3", type: "Storm Surge", area: "Coastal Area", active: true },
  ];

  const shelters = [
    {
      id: "S1",
      name: "Barangay Hall Shelter",
      distance: "450 m",
      status: "Open",
      capacity: 120,
      total: 200,
    },
    {
      id: "S2",
      name: "Elementary School Gym",
      distance: "1.2 km",
      status: "Open",
      capacity: 300,
      total: 400,
    },
    {
      id: "S3",
      name: "Community Center",
      distance: "2.5 km",
      status: "Limited",
      capacity: 180,
      total: 200,
    },
  ];

  const handleLogin = () => {
    if (!id || !pass) {
      Alert.alert("Error", "Please enter credentials.");
      return;
    }
    setScreen("home");
  };

  const sendSOS = () => {
    Alert.alert("SOS Sent", "Your location has been sent to CDRRMO.");
  };

  if (screen === "login") {
    return (
      <View style={styles.loginContainer}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.loginCard}>
          <View style={styles.logoContainer}>
            <View style={styles.logoCircle}>
              <Ionicons name="alert-circle" size={48} color="#fff" />
            </View>
            <Text style={styles.title}>GoSafeLink</Text>
            <Text style={styles.subtitle}>
              Disaster Relief Resource Allocation System
            </Text>
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              placeholder="User ID"
              value={id}
              onChangeText={setId}
              style={styles.input}
              placeholderTextColor="#9ca3af"
            />
            <TextInput
              placeholder="Password"
              secureTextEntry
              value={pass}
              onChangeText={setPass}
              style={styles.input}
              placeholderTextColor="#9ca3af"
            />
            <TouchableOpacity
              onPress={handleLogin}
              activeOpacity={0.8}
              style={styles.loginButton}
            >
              <Text style={styles.loginButtonText}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }

  if (screen === "home") {
    return (
      <View style={styles.homeContainer}>
        <StatusBar barStyle="dark-content" />
        <ScrollView contentContainerStyle={styles.homeContent}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Quick Actions</Text>
            <Text style={styles.headerSubtitle}>
              Get help fast — one tap SOS or find a safe route
            </Text>
          </View>

          <View style={styles.actionCards}>
            <TouchableOpacity
              onPress={sendSOS}
              activeOpacity={0.9}
              style={[styles.actionCard, styles.sosCard]}
            >
              <View style={styles.cardContent}>
                <View style={styles.iconContainer}>
                  <Ionicons name="alert-circle" size={40} color="#fff" />
                </View>
                <View style={styles.cardTextContainer}>
                  <Text style={styles.cardTitle}>SEND SOS</Text>
                  <Text style={styles.cardSubtitle}>
                    Emergency alert to CDRRMO
                  </Text>
                </View>
                <View style={styles.pulsingDot} />
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setScreen("shelters")}
              activeOpacity={0.9}
              style={[styles.actionCard, styles.routeCard]}
            >
              <View style={styles.cardContent}>
                <View style={styles.iconContainer}>
                  <Ionicons name="navigate" size={40} color="#fff" />
                </View>
                <View style={styles.cardTextContainer}>
                  <Text style={styles.cardTitle}>Safe Route Map</Text>
                  <Text style={styles.cardSubtitle}>
                    Navigate to nearest shelter
                  </Text>
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setScreen("hazards")}
              activeOpacity={0.9}
              style={[styles.actionCard, styles.hazardCardButton]}
            >
              <View style={styles.cardContent}>
                <View style={styles.iconContainer}>
                  <Ionicons name="warning" size={40} color="#fff" />
                </View>
                <View style={styles.cardTextContainer}>
                  <Text style={styles.cardTitle}>Hazard Map</Text>
                  <Text style={styles.cardSubtitle}>
                    View active hazard zones
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    );
  }

  if (screen === "shelters") {
    return (
      <View style={styles.sheltersContainer}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.screenHeader}>
          <TouchableOpacity
            onPress={() => setScreen("home")}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color="#1f2937" />
          </TouchableOpacity>
          <View style={styles.screenHeaderText}>
            <Text style={styles.screenTitle}>Nearby Shelters</Text>
            <Text style={styles.screenSubtitle}>
              Find the closest evacuation centers
            </Text>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.sheltersContent}>
          {shelters.map((item) => {
            const percentage = (item.capacity / item.total) * 100;
            return (
              <View key={item.id} style={styles.shelterCard}>
                <View style={styles.shelterHeader}>
                  <View style={styles.shelterInfo}>
                    <Text style={styles.shelterName}>{item.name}</Text>
                    <View style={styles.shelterMeta}>
                      <View style={styles.metaItem}>
                        <Ionicons name="location" size={16} color="#6b7280" />
                        <Text style={styles.metaText}>{item.distance}</Text>
                      </View>
                      <View
                        style={[
                          styles.statusBadge,
                          item.status === "Open"
                            ? styles.statusOpen
                            : styles.statusLimited,
                        ]}
                      >
                        <Ionicons
                          name="checkmark-circle"
                          size={16}
                          color={item.status === "Open" ? "#059669" : "#d97706"}
                        />
                        <Text
                          style={[
                            styles.statusText,
                            item.status === "Open"
                              ? styles.statusTextOpen
                              : styles.statusTextLimited,
                          ]}
                        >
                          {item.status}
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>

                <View style={styles.capacitySection}>
                  <View style={styles.capacityHeader}>
                    <View style={styles.capacityLabel}>
                      <Ionicons name="people" size={16} color="#6b7280" />
                      <Text style={styles.capacityText}>Capacity</Text>
                    </View>
                    <Text style={styles.capacityValue}>
                      {item.capacity}/{item.total}
                    </Text>
                  </View>
                  <View style={styles.progressBar}>
                    <View
                      style={[
                        styles.progressFill,
                        {
                          width: `${percentage}%`,
                          backgroundColor: percentage > 80 ? "#dc2626" : "#2563eb",
                        },
                      ]}
                    />
                  </View>
                </View>
              </View>
            );
          })}
        </ScrollView>
      </View>
    );
  }

  if (screen === "hazards") {
    return (
      <View style={styles.hazardsContainer}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.screenHeader}>
          <TouchableOpacity
            onPress={() => setScreen("home")}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color="#1f2937" />
          </TouchableOpacity>
          <View style={styles.screenHeaderText}>
            <Text style={styles.screenTitle}>Active Hazards</Text>
            <Text style={styles.screenSubtitle}>
              Current danger zones in your area
            </Text>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.hazardsContent}>
          {hazards.map((h) => (
            <View
              key={h.id}
              style={[
                styles.hazardCard,
                h.active ? styles.hazardCardActive : styles.hazardCardInactive,
              ]}
            >
              <View style={styles.hazardContent}>
                <View style={styles.hazardLeft}>
                  <View
                    style={[
                      styles.hazardIcon,
                      h.active
                        ? styles.hazardIconActive
                        : styles.hazardIconInactive,
                    ]}
                  >
                    <Ionicons
                      name="warning"
                      size={24}
                      color={h.active ? "#dc2626" : "#9ca3af"}
                    />
                  </View>
                  <View>
                    <Text style={styles.hazardType}>{h.type}</Text>
                    <Text style={styles.hazardArea}>{h.area}</Text>
                  </View>
                </View>
                <View
                  style={[
                    styles.hazardBadge,
                    h.active
                      ? styles.hazardBadgeActive
                      : styles.hazardBadgeInactive,
                  ]}
                >
                  <Text
                    style={[
                      styles.hazardBadgeText,
                      h.active
                        ? styles.hazardBadgeTextActive
                        : styles.hazardBadgeTextInactive,
                    ]}
                  >
                    {h.active ? "Active" : "Inactive"}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  loginContainer: {
    flex: 1,
    backgroundColor: "#fef3c7",
    justifyContent: "center",
    padding: 20,
  },
  loginCard: {
    backgroundColor: "#fff",
    borderRadius: 30,
    padding: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 30,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: "#dc2626",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    shadowColor: "#dc2626",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#dc2626",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13,
    color: "#6b7280",
    textAlign: "center",
  },
  inputContainer: {
    gap: 15,
  },
  input: {
    backgroundColor: "#f9fafb",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 15,
    padding: 15,
    fontSize: 16,
  },
  loginButton: {
    marginTop: 5,
    borderRadius: 15,
    overflow: "hidden",
    shadowColor: "#dc2626",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    backgroundColor: "#dc2626",
    padding: 16,
    alignItems: "center",
  },
  loginButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  homeContainer: {
    flex: 1,
    backgroundColor: "#f0f9ff",
  },
  homeContent: {
    padding: 20,
    paddingTop: 60,
  },
  header: {
    marginBottom: 25,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 15,
    color: "#6b7280",
  },
  actionCards: {
    gap: 15,
  },
  actionCard: {
    borderRadius: 25,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
    padding: 25,
  },
  sosCard: {
    backgroundColor: "#dc2626",
  },
  routeCard: {
    backgroundColor: "#2563eb",
  },
  hazardCardButton: {
    backgroundColor: "#f59e0b",
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 15,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  cardTextContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 13,
    color: "rgba(255,255,255,0.9)",
  },
  pulsingDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
  },

  sheltersContainer: {
    flex: 1,
    backgroundColor: "#f0f9ff",
  },
  screenHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    paddingTop: 60,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#f3f4f6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  screenHeaderText: {
    flex: 1,
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1f2937",
  },
  screenSubtitle: {
    fontSize: 13,
    color: "#6b7280",
    marginTop: 2,
  },
  sheltersContent: {
    padding: 20,
    gap: 15,
  },
  shelterCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  shelterHeader: {
    marginBottom: 15,
  },
  shelterInfo: {
    gap: 10,
  },
  shelterName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1f2937",
  },
  shelterMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  metaText: {
    fontSize: 14,
    color: "#6b7280",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    gap: 5,
  },
  statusOpen: {
    backgroundColor: "#d1fae5",
  },
  statusLimited: {
    backgroundColor: "#fef3c7",
  },
  statusText: {
    fontSize: 13,
    fontWeight: "600",
  },
  statusTextOpen: {
    color: "#059669",
  },
  statusTextLimited: {
    color: "#d97706",
  },
  capacitySection: {
    gap: 10,
  },
  capacityHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  capacityLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  capacityText: {
    fontSize: 14,
    color: "#6b7280",
  },
  capacityValue: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#1f2937",
  },
  progressBar: {
    height: 8,
    backgroundColor: "#e5e7eb",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 4,
  },

  hazardsContainer: {
    flex: 1,
    backgroundColor: "#fef2f2",
  },
  hazardsContent: {
    padding: 20,
    gap: 15,
  },
  hazardCard: {
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  hazardCardActive: {
    backgroundColor: "#fee2e2",
    borderWidth: 1,
    borderColor: "#fecaca",
  },
  hazardCardInactive: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  hazardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  hazardLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    flex: 1,
  },
  hazardIcon: {
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  hazardIconActive: {
    backgroundColor: "#fecaca",
  },
  hazardIconInactive: {
    backgroundColor: "#f3f4f6",
  },
  hazardType: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 3,
  },
  hazardArea: {
    fontSize: 14,
    color: "#6b7280",
  },
  hazardBadge: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  hazardBadgeActive: {
    backgroundColor: "#fecaca",
  },
  hazardBadgeInactive: {
    backgroundColor: "#f3f4f6",
  },
  hazardBadgeText: {
    fontSize: 13,
    fontWeight: "600",
  },
  hazardBadgeTextActive: {
    color: "#dc2626",
  },
  hazardBadgeTextInactive: {
    color: "#6b7280",
  },
});