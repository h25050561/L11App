import react from 'react';
import {datasource} from "./Data";
import {View, TextInput, Button} from "react-native";
import {Picker} from '@react-native-picker/picker'
import React from "react";

const Add = ({ navigation }) => {
    const [value, setValue] = React.useState('');
    const [letterType, setLetterType] = React.useState('Vowels');

    return (
        <View style={{marginTop:40}}>
            <TextInput maxLength={1} label={'Letter: '} style={{borderWidth: 1}} onChangeText={(text) => setValue(text)}/>
            <Picker value={letterType} onValueChange={(value) => setLetterType(value)} >
                <Picker.Item label={"Vowels"} value={"Vowels"} />
                <Picker.Item label={"Consonants"} value={"Consonants"} />
            </Picker>
            <Button title='Add Letter' onPress={() => {
                                           let item = {key: value};
                                           let indexNum = 1;
                                           if (letterType === 'Vowels') {
                                               indexNum =0;
                                           }
                                           datasource[indexNum].data.push(item);
                                           navigation.navigate("Home");

                                       }}/>
        </View>
    )
}

export default Add;