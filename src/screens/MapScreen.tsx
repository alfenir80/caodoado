import React, { useEffect, useRef, useState} from "react";
import { View, Text, StyleSheet, Pressable, Alert, ActivityIndicator } from "react-native";
import MapView, { Marker, Region, Callout } from "react-native-maps";
import * as Location from "expo-location";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/AppNavigator";
import { useAppStore } from "../store/AppStore";
import { Badge  } from  "../components/UI";
import { colors, typography, spacing, borderRadius, zIndex, STATUS_META } from "./themes";

type Props = NativeStackScreenProps<RootStackParamList, "Map">;

const SP_REGION = {
  latitude: -23.55052,
  longitude: -46.633308,
  latitudeDelta: 0.5,
  longitudeDelta: 0.5,
};

export const MapScreen: React.FC<Props> = ({ navigation }) => {
  const { state, dispatch } = useAppStore();
  const [region, setRegion] = useState<Region>(SP_REGION);
  const mapRef = useRef<MapView>(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permissão negada", "Precisamos de acesso à localização para mostrar os casos próximos.");
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;
      const userRegion = {
        latitude,
        longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      };
      setRegion(userRegion);
      mapRef.current?.animateToRegion(userRegion, 1000);
    })();
  }, []);

  const handleMyLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permissão negada", "Não foi possível acessar sua localização atual.");
        return;
      }
      const location = await Location.getCurrentPositionAsync({});
      const userRegion = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      };
      setRegion(userRegion);
      mapRef.current?.animateToRegion(userRegion, 1000);
    } catch (error) {
      console.error("Erro ao obter localização atual:", error);
      Alert.alert("Localização indisponível", "Não foi possível obter sua posição atual.");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.mapWrapper}>

        {state.loadingCases && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={styles.loadingTxt}>Carregando casos...</Text>
          </View>
        )}

        <MapView ref={mapRef} style={styles.map} initialRegion={region} showsUserLocation>
          {state.cases.map((caseItem) => {
            const meta = STATUS_META[caseItem.status] ?? {
              label: "Desconhecido",
              color: colors.status.statusFechado,
              surface: colors.status.statusFechadoSurface,
              pinColor: colors.status.statusFechado,
            };
            return (
              <Marker
                key={caseItem.id}
                coordinate={{
                  latitude: caseItem.location.latitude,
                  longitude: caseItem.location.longitude,
                }}
                pinColor={meta.pinColor}                                        // ← MUDOU (sem cast)
                onCalloutPress={() =>                                           // ← NOVO
                  navigation.navigate("CaseDetails", { caseId: caseItem.id })
                }
              >
                <Callout tooltip={false}>
                  <View style={styles.callout}>
                    <Text style={styles.calloutSituation}>{caseItem.situation}</Text>
                    <Badge label={meta.label} color={meta.color} surface={meta.surface} />  {/* ← label legível */}
                    <Text style={styles.calloutAction}>Toque para ver detalhes</Text>
                  </View>
                </Callout>
              </Marker>
            );
          })}
        </MapView>
      </View>

      <View style={styles.legend}>
        {Object.entries(STATUS_META).map(([status, meta]) => (
          <View key={status} style={styles.legendRow}>
            <View style={[styles.legendDot, { backgroundColor: meta.color }]} />
            <Text style={styles.legendTxt}>{meta.label}</Text>
          </View>
        ))}
      </View>

      <Pressable style={styles.myLocationButton} onPress={handleMyLocation}>
        <View style={styles.myLocationIcon} />
      </Pressable>

      <Pressable style={styles.fab} onPress={() => { dispatch({ type: "draft/reset" }); navigation.navigate("NewCasePhoto"); }}>
        <Text style={styles.fabTxt}>Reportar</Text>
        <Text style={styles.fabIcon}>+</Text>
      </Pressable>

    </View>
  );  

};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  mapWrapper: {
    flex: 1,
  },
  map: {
    flex: 1,
  },

  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
    gap: spacing.md,
  },

  loadingTxt: {
    fontSize: typography.fontSize.medium,
    color: colors.textSecondary,
    fontWeight: typography.fontWeight.medium,
  },

  callout: {
    width: 200,
    padding: spacing.sm,
    gap: spacing.sm,
  },

  calloutSituation: {
    fontSize: typography.fontSize.medium,
    fontWeight: typography.fontWeight.extrabold,
    color: colors.textPrimary,
  },

  calloutAction: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.medium,
    color: colors.primaryLight,
    marginTop: spacing.xs,
  },

  legend: {
    position: "absolute",
    top: 12,
    left: 12,
    backgroundColor: colors.surface,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 2,
    zIndex: zIndex.tooltip,
  },

  legendRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },

  legendDot: {
    width: 12,
    height: 12,
    borderRadius: borderRadius.full,
  },

  legendTxt: {
    fontSize: typography.fontSize.xs,
    color: colors.textSecondary,
    fontWeight: typography.fontWeight.semibold,
  },

  myLocationButton: {
    position: "absolute",
    bottom: 20,
    right: 20,
    backgroundColor: colors.primary,
    padding: spacing.sm,
    borderRadius: borderRadius.full,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
    zIndex: zIndex.tooltip,
  },

  myLocationIcon: {
    width: 16,
    height: 16,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surface,
  },

  fab: {
    position: "absolute",
    bottom: 32,
    alignSelf: "center",
    backgroundColor: colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 30,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 10,
    zIndex: 999,
  },

  fabTxt: {
    fontSize: typography.fontSize.base,
    color: colors.white,
    fontWeight: typography.fontWeight.bold,
  },

  fabIcon: {
    marginLeft: spacing.sm,
    fontSize: 24,
    lineHeight: 24,
    color: colors.white,
    fontWeight: typography.fontWeight.bold,
  },

});
