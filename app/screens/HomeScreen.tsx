import { TouchableOpacity, StyleSheet, Text, View, Image } from 'react-native';
import { useEffect, useState } from 'react';

const HomeScreen = () => {
    const [city, setCity] = useState('Casablanca');
    const [weatherData, setWeatherData] = useState<any>(null);
    const apikey = '9322c758aa7ad166da03cbe5b59d0cbd';

    const fetchData = async () => {
        try {
            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`);
            const data = await response.json();
            setWeatherData(data);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        setInterval(() => {
            fetchData();
        }, 30000);
    }, [city]);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.location}>📍 {city || "San Francisco, CA"}</Text>
            </View>

            <View style={styles.weatherBox}>
                <Image
                    source={{ uri: `https://openweathermap.org/img/wn/${weatherData?.weather?.[0]?.icon || "01d"}@4x.png` }}
                    style={styles.icon}
                />

                <View style={styles.tempRow}>
                    <Text style={styles.temp}>
                        {weatherData?.main?.temp ? Math.round(weatherData.main.temp - 273.15) : 72}
                    </Text>
                    <Text style={styles.degree}>°C</Text>
                </View>

                <Text style={styles.desc}>
                    {weatherData?.weather?.[0]?.description || "Partly Cloudy"}
                </Text>

                <Text style={styles.minMax}>
                    ↑ {weatherData?.main?.temp_max ? Math.round(weatherData.main.temp_max - 273.15) : 78}°  ↓ {weatherData?.main?.temp_min ? Math.round(weatherData.main.temp_min - 273.15) : 64}°
                </Text>
            </View>

            <Text style={styles.sectionTitle}>Today's Details</Text>

            <View style={styles.grid}>
                <View style={styles.card}>
                    <Text style={styles.cardLabel}>💧 HUMIDITY</Text>
                    <Text style={styles.cardValue}>{weatherData?.main?.humidity || 45}%</Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardLabel}>🌬️ WIND</Text>
                    <Text style={styles.cardValue}>{weatherData?.wind?.speed || 5} m/s</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0B1220",
        paddingHorizontal: 20,
        paddingTop: 55,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    location: {
        fontSize: 18,
        fontWeight: "700",
        color: "#FFFFFF",
    },

    bell: {
        fontSize: 22,
    },
    weatherBox: {
        alignItems: "center",
        marginTop: 40,
        marginBottom: 40,
    },
    icon: {
        width: 180,
        height: 180,
    },
    tempRow: {
        flexDirection: "row",
        alignItems: "flex-start",
    },
    temp: {
        fontSize: 90,
        fontWeight: "300",
        color: "#FFFFFF",
    },

    degree: {
        fontSize: 32,
        color: "#7DD3FC",
        marginTop: 15,
    },
    desc: {
        fontSize: 18,
        color: "#CBD5E1",
        marginTop: -5,
        textTransform: "capitalize",
    },

    minMax: {
        fontSize: 15,
        color: "#94A3B8",
        marginTop: 10,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "800",
        color: "#2C3A4B",
        marginBottom: 14,
    },
    grid: {
        flexDirection: "row",
        gap: 14,
        marginBottom: 14,
    },
    card: {
        flex: 1,
        backgroundColor: "#172033",
        borderRadius: 24,
        padding: 20,
        shadowColor: "#000",
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 8,
    },
    uvCard: {
        backgroundColor: "#EEF5FF",
        borderRadius: 16,
        padding: 16,
    },
    cardLabel: {
        fontSize: 12,
        color: "#94A3B8",
        fontWeight: "700",
        marginBottom: 12,
    },

    cardValue: {
        fontSize: 30,
        color: "#FFFFFF",
        fontWeight: "800",
    },
    cardText: {
        fontSize: 11,
        color: "#6F7A89",
    },
    progressBg: {
        height: 5,
        backgroundColor: "#D5E4FA",
        borderRadius: 10,
        marginBottom: 8,
    },
    progressFill: {
        width: "35%",
        height: 5,
        backgroundColor: "#1E88E5",
        borderRadius: 10,
    }
});

export default HomeScreen;