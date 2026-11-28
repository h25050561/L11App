import {datasource} from "./Data";
import {View, TextInput, Button, Text, Alert} from "react-native";
import {Picker} from '@react-native-picker/picker'
import React from "react";

const Edit = ({ navigation, route }) => {
    const [letter, setLetter] = React.useState(route.params.key);
    const [type, setType] = React.useState(route.params.type);

    return (
        <View style={{marginTop:40}}>
            <Text>Letter:</Text>
            <TextInput maxLength={1} style={{borderWidth: 1}} onChangeText={(text) => setLetter(text)} value={letter}/>
            <View style={{margin:10, flexDirection:'row'}}>
                <Button title={'Save'} onPress={() => {
                    let item = {key: letter};
                    let indexNum = 1;
                    if (type === "Vowels") {
                        indexNum = 0;
                    }
                    datasource[indexNum].data[route.params.index].key = letter;
                    navigation.navigate("Home");
                }} />
                <Button title={'Delete'} onPress={() => {
                    let item = {key: letter};
                    let indexNum = 1;
                    if (type === "Vowels") {
                        indexNum = 0;
                    }
                    Alert.alert("Are you sure?", '', [
                        {text: "Yes, Delete", onPress: () => {
                                datasource[indexNum].data.splice(route.params.index, 1);
                                navigation.navigate("Home");
                            }},
                        {text: "No"}
                    ])
                }}/>
            </View>
        </View>
    )
}

export default Edit;