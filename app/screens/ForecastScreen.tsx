import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import * as Location from "expo-location";
import { useEffect, useState } from 'react';


const ForecastScreen = () => {

    const [dailyWeather, setDailyWeather] = useState<any>(null);

    const fetch7DaysWeather = async () => {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
            console.error("Permission to access location was denied");
            return;
        }

        const location = await Location.getCurrentPositionAsync({});
        const { latitude, longitude } = location.coords;

        try {
            const response = await fetch(`https://api.openweathermap.org/data/2.5/onecall?lat=${latitude}&lon=${longitude}&exclude=current,minutely,hourly,alerts&appid=9322c758aa7ad166da03cbe5b59d0cbd`);
            const data = await response.json();

            setDailyWeather(data.daily);

        } catch (error) {
            console.error("Error fetching weather data:", error);
        }
    }

    useEffect(() => {
        fetch7DaysWeather();
        const interval = setInterval(fetch7DaysWeather, 3600000);
        return () => clearInterval(interval);
    }, []);

    return (
        <View style={styles.container}>
            {dailyWeather?.map((day: any, index: number) => (
                <View key={index} style={styles.dayCard}>
                    <View>
                        <Text style={styles.dayText}>
                            {new Date(day.dt * 1000).toLocaleDateString("fr-FR", {
                                weekday: "long",
                            })}
                        </Text>

                        <Text style={styles.desc}>
                            {day.weather?.[0]?.description}
                        </Text>
                    </View>

                    <Text style={styles.dayTemp}>
                        {Math.round(day.temp.max)}° / {Math.round(day.temp.min)}°
                    </Text>
                </View>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0B1220",
        paddingHorizontal: 20,
        paddingTop: 60,
    },
    dayCard: {
        backgroundColor: "#172033",
        borderRadius: 16,
        padding: 16,
        marginBottom: 10,
        flexDirection: "row",
        justifyContent: "space-between",
    },

    dayText: {
        color: "#CBD5E1",
        fontSize: 15,
        fontWeight: "600",
    },

    dayTemp: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "800",
    },
    refreshBtn: {
        backgroundColor: "#3B82F6",
        borderRadius: 16,
        padding: 16,
        alignItems: "center",
        marginTop: 20,
    },
    desc: {
        color: "#94A3B8",
        fontSize: 12,
        textTransform: "capitalize",
        marginTop: 4,
    },
});

export default ForecastScreen;
