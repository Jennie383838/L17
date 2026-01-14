import React, { useState, useEffect } from 'react';
import { FlatList, StatusBar, Text, TextInput, View, Image, StyleSheet } from 'react-native';

let originalData = [];

const App = () => {
    const [myData, setMyData] = useState([]);

    useEffect(() => {
        const myurl = "https://onlinecardappwebservice-iu6e.onrender.com/allcards";
        fetch(myurl)
            .then((response) => response.json())
            .then((myJson) => {
                setMyData(myJson);
                originalData = myJson;
            })
            .catch((error) => console.error(error));
    }, []);

    const FilterData = (text) => {
        if (text !== '') {
            const myFilteredData = originalData.filter((item) =>
                item.card_name.toLowerCase().includes(text.toLowerCase())
            );
            setMyData(myFilteredData);
        } else {
            setMyData(originalData);
        }
    };

    const renderItem = ({ item }) => (
        <View style={styles.cardContainer}>
            <Text style={styles.cardName}>{item.card_name}</Text>
            <Image
                source={{ uri: item.card_pic }}
                style={styles.cardImage}
                resizeMode="contain"
            />
        </View>
    );

    return (
        <View style={styles.container}>
            <StatusBar />
            <Text style={styles.label}>Search:</Text>
            <TextInput
                style={styles.searchInput}
                placeholder="Type card name..."
                onChangeText={(text) => FilterData(text)}
            />
            <FlatList
                data={myData}
                renderItem={renderItem}
                keyExtractor={(item, index) => index.toString()}
                contentContainerStyle={{ paddingBottom: 20 }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 10,
        backgroundColor: '#f0f0f0',
        flex: 1,
    },
    label: {
        fontWeight: 'bold',
        marginBottom: 5,
        fontSize: 16,
    },
    searchInput: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        padding: 8,
        marginBottom: 10,
        backgroundColor: '#fff',
    },
    cardContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 10,
        marginBottom: 10,
        backgroundColor: '#fff',
    },
    cardName: {
        flex: 1,
        fontWeight: 'bold',
        fontSize: 16,
    },
    cardImage: {
        width: 100,
        height: 140,
        marginLeft: 10,
        borderRadius: 5,
    },
});

export default App;
