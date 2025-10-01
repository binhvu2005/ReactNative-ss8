import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Alert, Button, View } from "react-native";
import B1 from "@/components/ex/B1";
import B2 from "@/components/ex/B2";
import B3 from "@/components/ex/B3";
import B4 from "@/components/ex/B4";
import B5 from "@/components/ex/B5";
import B6 from "@/components/ex/B6";
import B7 from "@/components/ex/B7";
import B8 from "@/components/ex/B8";

const KEY_USERNAME = "username";
const KEY_USER = "user";

export default function index() {
  //   const saveStringData = async (key: string, value: string) => {
  //     try {
  //       await AsyncStorage.setItem(key, value);
  //       Alert.alert("Lưu dữ liệu thành công");
  //     } catch (error) {
  //       Alert.alert("Lưu dữ liệu không thành công");
  //     }
  //   };

  //   const saveObjectData = async (
  //     key: string,
  //     value: { id: number; name: string; age: number }
  //   ) => {
  //     try {
  //       const convertData = JSON.stringify(value);
  //       await AsyncStorage.setItem(key, convertData);
  //       Alert.alert("Lưu dữ liệu thành công");
  //     } catch (error) {
  //       Alert.alert("Lưu dữ liệu không thành công");
  //     }
  //   };

  //   const readStringData = async (key: string) => {
  //     try {
  //       const value = await AsyncStorage.getItem(key);
  //       if (value !== null) {
  //         console.log(`value : ${value}`);
  //       } else {
  //         Alert.alert(`Không có : ${key}`);
  //       }
  //     } catch (error) {
  //       Alert.alert("Đọc dữ liệu không thành công");
  //     }
  //   };

  //   const readObjectData = async (key: string) => {
  //     try {
  //       const value = await AsyncStorage.getItem(key);
  //       if (value !== null) {
  //         const parse = JSON.parse(value);
  //         console.log(parse);
  //       } else {
  //         Alert.alert(`Không có : ${key}`);
  //       }
  //     } catch (error) {
  //       Alert.alert("Đọc dữ liệu không thành công");
  //     }
  //   };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* <View>HoomScreen </View>
      <Button
        title="Lưu dữ liệu dạng chuỗi"
        onPress={() => saveStringData(KEY_USERNAME, "Nguyễn Văn C")}
      />
      <Button
        title="Lưu dữ liệu dạng object"
        onPress={() =>
          saveObjectData(KEY_USER, { id: 1, name: "Nguyễn Văn A", age: 18 })
        }
      />
      <Button
        title="Lấy dữ liệu string"
        onPress={() => readStringData(KEY_USERNAME)}
      />
      <Button
        title="Lấy dữ liệu object"
        onPress={() => readObjectData(KEY_USER)}
      /> */}
      {/* <B1 /> */}
      {/* <B2 /> */}
      {/* <B3 /> */}
      {/* <B4 /> */}
      {/* <B5 /> */}
      <B6 />
      {/* <B7 /> */}
      {/* <B8 /> */}
    </SafeAreaView>
  );
}
