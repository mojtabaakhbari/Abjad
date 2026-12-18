import {useState} from 'react';
import {
  View,
  ImageBackground,
  TextInput,
  TouchableOpacity,
  Text,
  Keyboard,
  StyleSheet,
  Alert,
  Modal,
  ScrollView
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import Dialog from 'react-native-dialog';
import Toast, {BaseToast, InfoToast} from 'react-native-toast-message';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import * as FileSystem from 'expo-file-system';
import * as DocumentPicker from 'expo-document-picker';
import ModalSelector from 'react-native-modal-selector';
import RadioButtonGroup, { RadioButtonItem } from "expo-radio-button";
const dir = FileSystem.documentDirectory;


const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
const toastConfig = {
  /*
    Overwrite 'success' type,
    by modifying the existing `BaseToast` component
  */
  success: props => (
    <BaseToast
      {...props}
      style={{
        borderLeftColor: 'green',
        borderLeftWidth: 15,
        maxWidth: '80%',
      }}
      contentContainerStyle={{paddingHorizontal: 15}}
      text1Style={{
        fontSize: 15,
        fontWeight: '400',
        color: 'black',
      }}
      text2Style={{
        fontSize: 16,
        fontWeight: '400',
        color: 'black',
      }}
    />
  ),
  /*
    Overwrite 'error' type,
    by modifying the existing `ErrorToast` component
  */
  info: props => (
    <InfoToast
      {...props}
      style={{
        borderLeftColor: 'yellow',
        borderLeftWidth: 15,
        maxWidth: '80%',
      }}
      contentContainerStyle={{paddingHorizontal: 15}}
      text1Style={{
        fontSize: 15,
        fontWeight: '400',
        color: 'black',
      }}
      text2Style={{
        fontSize: 16,
        fontWeight: '400',
        color: 'black',
      }}
    />
  ),
};

const abjadModalData = [];
function resetSettings() {
  alpha_abjad = {
    'أ': ['الف', BigInt(1)],
    'إ' : ['الف', BigInt(1)],
  آ: ['الف', BigInt(1)],
  ا: ['الف', BigInt(1)],
  ب: ['با', BigInt(2)],
  ت: ['تا', BigInt(400)],
  ث: ['ثا', BigInt(500)],
  ج: ['جیم', BigInt(3)],
  ح: ['حا', BigInt(8)],
  خ: ['خا', BigInt(600)],
  د: ['دال', BigInt(4)],
  ذ: ['ذال', BigInt(700)],
  ر: ['را', BigInt(200)],
  ز: ['زا', BigInt(7)],
  س: ['سین', BigInt(60)],
  ش: ['شین', BigInt(300)],
  ص: ['صاد', BigInt(90)],
  ض: ['ضاد', BigInt(800)],
  ط: ['طا', BigInt(9)],
  ظ: ['ظا', BigInt(900)],
  ع: ['عین', BigInt(70)],
  غ: ['غین', BigInt(1000)],
  ف: ['فا', BigInt(80)],
  ق: ['قاف', BigInt(100)],
  ک: ['کاف', BigInt(20)],
  ك: ['کاف', BigInt(20)],
  ل: ['لام', BigInt(30)],
  م: ['میم', BigInt(40)],
  ن: ['نون', BigInt(50)],
  و: ['واو', BigInt(6)],
  ه: ['ها', BigInt(5)],
  ی: ['یا', BigInt(10)],
  ي: ['یا', BigInt(10)],
  ئ: ['یا', BigInt(10)],
  ة: ['ه ا', BigInt(5)],
  ؤ: ['واو', BigInt(6)],
    ء: ['ء', BigInt(10)],
    'گ': ['', BigInt(0)],
    'چ': ['', BigInt(0)],
    'پ': ['', BigInt(0)],
    'ژ': ['', BigInt(0)],
    ' ': ['', BigInt(0)],
  'ى' : ['یا', BigInt(10)]
};
  abjadModalData.length = 0;
  FileSystem.readDirectoryAsync(dir)
    .then(files => {
      for (let i = 0; i < files.length; i++) {
        if (files[i].endsWith('.txt')) {
          abjadModalData.push({
            key: dir + '/' + files[i],
            label: files[i].replace('.txt', ''),
          });
        }
      }
    })
    .catch(err => {
      Alert.alert('خطا', 'خطای بارگزاری فایل - دسترسی ها را چک کنید', [
        {text: 'باشه'},
      ]);
    });
}
let alpha_abjad = {
    'أ': ['الف', BigInt(1)],
    'إ' : ['الف', BigInt(1)],
  آ: ['الف', BigInt(1)],
  ا: ['الف', BigInt(1)],
  ب: ['با', BigInt(2)],
  ت: ['تا', BigInt(400)],
  ث: ['ثا', BigInt(500)],
  ج: ['جیم', BigInt(3)],
  ح: ['حا', BigInt(8)],
  خ: ['خا', BigInt(600)],
  د: ['دال', BigInt(4)],
  ذ: ['ذال', BigInt(700)],
  ر: ['را', BigInt(200)],
  ز: ['زا', BigInt(7)],
  س: ['سین', BigInt(60)],
  ش: ['شین', BigInt(300)],
  ص: ['صاد', BigInt(90)],
  ض: ['ضاد', BigInt(800)],
  ط: ['طا', BigInt(9)],
  ظ: ['ظا', BigInt(900)],
  ع: ['عین', BigInt(70)],
  غ: ['غین', BigInt(1000)],
  ف: ['فا', BigInt(80)],
  ق: ['قاف', BigInt(100)],
  ک: ['کاف', BigInt(20)],
  ك: ['کاف', BigInt(20)],
  ل: ['لام', BigInt(30)],
  م: ['میم', BigInt(40)],
  ن: ['نون', BigInt(50)],
  و: ['واو', BigInt(6)],
  ه: ['ها', BigInt(5)],
  ی: ['یا', BigInt(10)],
  ي: ['یا', BigInt(10)],
  ئ: ['یا', BigInt(10)],
  ة: ['ه ا', BigInt(5)],
  ؤ: ['واو', BigInt(6)],
  ء: ['ء', BigInt(10)],
  'گ': ['', BigInt(0)],
    'چ': ['', BigInt(0)],
    'پ': ['', BigInt(0)],
    'ژ': ['', BigInt(0)],
    ' ': ['', BigInt(0)],
  'ى' : ['یا', BigInt(10)]
};
let new_table = {};
FileSystem.readDirectoryAsync(dir)
  .then(files => {
    
    for (let i = 0; i < files.length; i++) {
      if (files[i].endsWith('.txt')) {
        abjadModalData.push({
          key: dir + '/' + files[i],
          label: files[i].replace('.txt', ''),
        });
      }
    }
  })
  .catch(err => {
    Alert.alert('خطا', 'خطای بارگزاری فایل - دسترسی ها را چک کنید', [
      {text: 'باشه'},
    ]);
  });
export default function App() {
  const [DelAbjad, setDelAbjad] = useState('');
  const [filename, setFileName] = useState("انتخاب فایل")
  const [pickedDocument, setPickedDocument] = useState(null);
  const [current, setCurrent] = useState("test");
  const [openMenu, setOpenMenu] = useState(false);
  const [chosenabjad, setAbjad] = useState('انتخاب ابجد');
  const [isLoading, setIsLoading] = useState(false);
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [AbjadNum, setAbjadNum] = useState(0n);
  const [HoroofNum, setHoroofNum] = useState(0n);
  const [ChoosenBatnNumber, setBatnNumber] = useState(0);
  const [MainText, setMainText] = useState('');
  const [MainText2, setMainText2] = useState('');
  const [BatnButtonPlaceholder, setBatnButtonPlaceholder] =
    useState('انتخاب بطن');
  const [modalTableVisible, setModalTableVisible] = useState(false)
  const [showCopyButtons, setShowCopyButtons] = useState(false);
  const [choosenAbjad, setChoosenAbjad] = useState('')
  const [dialogVisible, setDialogVisible] = useState(false);
  const [dialogVisibleMeqdar, setDialogMeqdarVisible] = useState(false);
  const [dialog2Visible, setDialog2Visible] = useState(false);
  const [dialoginputText, setDialogInputText] = useState('');
  const [clickedButtonkey, setClickedButtonKey] = useState(0);
  const [BatnDialogInputText, setBatnDialogInputText] = useState('');
  const [saveDialogVisible, setSaveDialogVisible] = useState(false);
  const [SaveDialogInputText, setSaveDialogInputText] = useState('');
  const [SaveFileName, setSaveFileName] = useState('');
  const [isFilePicked, setIsFilePicked] = useState(false)

  function produce() {
    Toast.show({
      type: 'info',
      text1: 'پیام',
      text2: 'لطفا صبر کنید 👋',
    });
    setIsLoading(true);
    setShowCopyButtons(false);
    delay(0.000001).then(s => {
      produce1();
    });
  }
  function produce1() {
    let old_table = {};
    new_table = old_table;
    if (current == "test") {
      MainText20 = MainText.replace(/\s/g, "");
    }
    else {
      MainText20 = MainText2.replace(/\s/g, "");
    }
    for (let char of MainText20) {
      if (alpha_abjad.hasOwnProperty(char)) {
        for (let moadel_char of alpha_abjad[char][0]) {
          if (old_table.hasOwnProperty(moadel_char)) {
            old_table[moadel_char] += BigInt(1);
          } else {
            old_table[moadel_char] = BigInt(1);
          }
        }
      }
    }
    for (let i = 2; i <= ChoosenBatnNumber; i++) {
      new_table = {};
      for (let old_key in old_table) {
        let old_count = old_table[old_key];
        for (let char of alpha_abjad[old_key][0]) {
          if (new_table.hasOwnProperty(char)) {
            new_table[char] += old_count;
          } else {
            new_table[char] = old_count;
          }
        }
      }
      old_table = new_table;
      if (i != ChoosenBatnNumber) {
        new_table = {};
      }
      
    }
    let sum = BigInt(0); // jame abjad horoof to batn
    for (let char in new_table) {
      if (alpha_abjad.hasOwnProperty(char)) {
        sum += alpha_abjad[char][1] * new_table[char];
      }
    }
    let numberofhoroof = Object.values(new_table).reduce(
      (acc, val) => acc + val,
      BigInt(0),
    );
    for (let char in new_table) {
      new_table[char] = String(new_table[char])
    }
    setAbjadNum(sum);
    setHoroofNum(numberofhoroof);
    setShowCopyButtons(true);
    setIsLoading(false);
    Toast.show({
      type: 'success',
      text1: 'پیام',
      text2: 'انجام شد 👍',
    });
    setModalTableVisible(true)
    Clipboard.setStringAsync(JSON.stringify(new_table, null, 2)).then(() => { })
  }
  Keyboard.addListener('keyboardDidShow', () => {
    setKeyboardVisible(true);
  });
  Keyboard.addListener('keyboardDidHide', () => {
    setKeyboardVisible(false);
  });
  const handleHorrofButtonPress = key => {
    Alert.alert('مشاهده مشخصات', `آیا میخواهید مقدار مرتبط با "${key}" را ببینید یا مقدار آن را عوض کنید ؟‌`, [
      {
        text: 'انصراف',
        onPress: () => '',
      style: 'cancel'},
      {
        text: 'تغییر مقدار',
        onPress: () => {
          setClickedButtonKey(key);
          Alert.alert(`تغییر وضعیت حرف : "${key}"`,
            'تغییر ابجد معادل یا تغییر مقدار عددی ؟',
            [
            {
        text: 'انصراف',
        onPress: () => '',
      style: 'cancel'},
              {
                text: 'تغییر مقدار عددی',
                onPress: () => {
                  setDialogMeqdarVisible(true);

                },
                style: 'ok'

              },
              {
                text: 'تغییر ابجد معادل',
                onPress: () => {
                  setDialogVisible(true);

                },
                style: 'ok'

              }
          ]
          
          )
        
        
        },
                      style: 'ok',
      },
      {
                      text: 'مشاهده',
        onPress: () => {
          Alert.alert(`حرف : ${key}`,
            `ابجد معادل : ${alpha_abjad[key][0]}
مقدار : ${alpha_abjad[key][1]}`
          )
                      },
                      style: 'ok',
                    }

    ])
    
  };
  
  const handleOkMeqdar = () => {
    // Call a function and pass the input text
    if (clickedButtonkey == "ی") {
      alpha_abjad['ى'][1] = BigInt(dialoginputText);
    }
    alpha_abjad[clickedButtonkey][1] = BigInt(dialoginputText);
    setDialogMeqdarVisible(false);
    Alert.alert(`حرف : ${clickedButtonkey}`,
      `ابجد معادل : ${alpha_abjad[clickedButtonkey][0]}
مقدار : ${alpha_abjad[clickedButtonkey][1]}`
    );
  };
  const handleOkHorrofButtonPress = () => {
    // Call a function and pass the input text
    if (clickedButtonkey == "ی") {
      alpha_abjad['ى'][0] = dialoginputText;
    }
    alpha_abjad[clickedButtonkey][0] = dialoginputText;
    setDialogVisible(false);
    Alert.alert(`حرف : ${clickedButtonkey}`,
      `ابجد معادل : ${alpha_abjad[clickedButtonkey][0]}
مقدار : ${alpha_abjad[clickedButtonkey][1]}`
    );
  };
  const copyToClipboard = (n) => {
    if (n == 2) {
      Clipboard.setStringAsync(String(AbjadNum)).then(() => {
        Toast.show({
          type: 'success',
          text1: 'پیام',
          text2: 'شماره ابجد کپی شد ✅',
        });
        setShowCopyButtons(true);
      })
      
      
    } else {
      Clipboard.setStringAsync(String(HoroofNum)).then(() => {
        Toast.show({
          type: 'success',
          text1: 'پیام',
          text2: 'تعداد حروف کپی شد ✅',
        });
        setShowCopyButtons(true);
      })
      
    }
    
  };
  let btns = Object.entries(alpha_abjad).map(([key, index]) => (
    <TouchableOpacity
      key={key}
      style={styles.abjadBtnStyle}
      disabled={isLoading}
      onPress={() => handleHorrofButtonPress(key)}>
      <Text style={{ color: 'black', fontSize: 16 }}>{key}</Text>
    </TouchableOpacity>
  ));
  function search_and_get_result(name) {
    for (let i of abjadModalData) {
      if (i.label == name) {
        return false;
      }
    }
    return true;
  }
  function saveTo() {
    let result = search_and_get_result(SaveDialogInputText);
    if (result) {
      if (SaveDialogInputText.replace(/\s/g, '').length == 0) {
        Alert.alert('خطا', 'نام فایل را اصلاح نمایید', [{text: 'باشه'}]);
      } else {
        FileSystem.writeAsStringAsync(
          dir + '/' + SaveDialogInputText + '.txt',
          Object.entries(alpha_abjad)
            .map(([key, value]) => {
              
              return JSON.stringify([key, [value[0], Number(value[1])]]);
            })
            .join('--'),
          
        )
          .then(success => {
            abjadModalData.push({
              key: dir + '/' + SaveDialogInputText + '.txt',
              label: SaveDialogInputText,
            });
            Toast.show({
              type: 'success',
              text1: 'پیام',
              text2: 'فایل مورد نظر ذخیره شد ✅',
            });
          })
          .catch(err => {
            Alert.alert('خطا', 'خطای ذخیره ی فایل - دسترسی هارا چک کنید', [
              {text: 'باشه'},
            ]);
          });
      }
    } else {
      Alert.alert('خطا', 'نام فایل تکراری است', [{text: 'باشه'}]);
    }
  }

  return (
    <SafeAreaProvider>
      <Dialog.Container visible={saveDialogVisible}>
        <Dialog.Title>ذخیره ابجد</Dialog.Title>
        <Dialog.Description>ذخیره این ابجد به نام ؟</Dialog.Description>
        <Dialog.Input
          placeholder=""
          inputMode="text"
          keyboardType="default"be
          onChangeText={setSaveDialogInputText}
        />
        <Dialog.Button
          label="انصراف"
          onPress={() => setSaveDialogVisible(false)}
        />
        <Dialog.Button
          label="تایید"
          onPress={() => {
            setSaveFileName(SaveDialogInputText);
            setSaveDialogVisible(false);
            saveTo();
          }}
        />
      </Dialog.Container>

      <ImageBackground
        source={require('./assets/pic.jpg')}
        style={{
          flex: 1,
          gap: keyboardVisible ? 1 : 20,
          justifyContent: 'center',
        }}>
        {!keyboardVisible && (
          <TouchableOpacity
            style={{
              paddingHorizontal: 10,
              height: 40,
              borderColor: 'black',
              borderWidth: 2,
              alignSelf: 'center',
            }}
            disabled={isLoading}
            onPress={() => {
              setSaveDialogVisible(true);
            }}>
            <Text
              style={{
                color: 'black',
                fontSize: 16,
                textAlign: 'center',
                transform: [{translateY: 7}],
              }}>
              ذخیره ابجد
            </Text>
          </TouchableOpacity>
        )}
        {!keyboardVisible && (
          <ModalSelector
            style={{
              minWidth: 150,
              alignSelf: 'center',
            }}
            data={abjadModalData}
            supportedOrientations={['landscape']}
            accessible={true}
            disabled={isLoading}
            cancelText={'انصراف'}
            optionContainerStyle={{
              backgroundColor: 'rgba(0,0,0,0.4)',
            }}
            optionTextStyle={{color: 'white'}}
            onChange={chosenItem => {
              setDelAbjad(chosenItem.key);
              FileSystem.readAsStringAsync(chosenItem.key)
                .then(fileContent => {
                  const newData = fileContent.split('--').forEach(item => {
                    const [key, value] = JSON.parse(item);
                    alpha_abjad[key] = [value[0], BigInt(value[1])];
                  });
                  Toast.show({
                    type: 'success',
                    text1: 'پیام',
                    text2: 'انجام شد ✅',
                  });
                  setAbjad(`ابجد انتخابی : ${chosenItem.label}`);
                  setChoosenAbjad(chosenItem.label);
                })
                .catch(err => {
                  Alert.alert(
                    'خطا',
                    'خطای بارگزاری فایل - دسترسی هارا چک کنید',
                    [{text: 'باشه'}],
                  );
                });
            }}>
            <TextInput
              style={{
                paddingHorizontal: 10,
                color: 'black',
                fontSize: 16,
                textAlign: 'center',
                height: 40,
                borderColor: 'black',
                borderWidth: 2,
              }}
              editable={false}
              placeholder={chosenabjad}
              value={chosenabjad}
            />
          </ModalSelector>
        )}
        {!keyboardVisible && (
          <TouchableOpacity
            style={{
              paddingHorizontal: 10,
              height: 40,
              borderColor: 'black',
              borderWidth: 2,
              alignSelf: 'center',
            }}
            disabled={isLoading}
            onPress={() => {
              if (DelAbjad.length !== 0) {
                Alert.alert(
                  'حذف ابجد',
                  `ابجد انتخابی به نام "${choosenAbjad}" حذف شود ؟‌`,
                  [
                    {
                      text: 'نه',
                      onPress: () => '',
                      style: 'cancel',
                    },
                    {
                      text: 'اره',
                      onPress: () => {
                        FileSystem.deleteAsync(DelAbjad)
                          .then(() => {
                            resetSettings();
                          })
                          .then(() => {
                            setAbjad('انتخاب ابجد');
                            Toast.show({
                              type: 'success',
                              text1: 'پیام',
                              text2: 'فایل انتخابی پاک شد ✅',
                            });
                            setDelAbjad('');
                          })
                          .catch(err => {
                            
                            Alert.alert(
                              'خطا',
                              'خطای حذف فایل - دسترسی هارا چک کنید',
                              [{text: 'باشه'}],
                            );
                          });
                      },
                    },
                  ],
                );
              }
            }}>
            <Text
              style={{
                color: 'black',
                fontSize: 16,
                textAlign: 'center',
                transform: [{translateY: 7}],
              }}>
              حذف ابجد انتخابی
            </Text>
          </TouchableOpacity>
        )}
        <View style={{
          flexDirection: "row",
          justifyContent: "center"
          
          
        }}>
          <View>
        {current == "test" &&  ( 
          <TextInput
          placeholder="متن را وارد کنید ..."
          placeholderTextColor="black"
          onChangeText={setMainText}
          value={MainText}
          style={styles.mainTextInput}
          maxLength={5000000}
            />)}
          {current == "test2" &&  ( 
           <TouchableOpacity
            style={{
                paddingHorizontal: 20,
              height: 45,
              borderColor: 'black',
              borderWidth: 2,
              alignSelf: 'center',
            }}
            disabled={isLoading}
            onPress={() => {
              DocumentPicker.getDocumentAsync({
                'copyToCacheDirectory': true,
              'type': 'text/*'}).then((success) => 
              {
                setIsFilePicked(true);
                if (success.canceled == false) {
                  setFileName(success.assets[0].name.replace('.txt', ''))
                  FileSystem.readAsStringAsync(success.assets[0].uri).then((fileContent) => {
                    setMainText2(fileContent);
                  })
                }
                else {
                  setFileName("انتخاب فایل");
                }
              }
              ).catch((err) => {
                console.log(err)
                Alert.alert('خطا', 'خطای بارگزاری فایل',[{text: 'باشه'}])
              })
            }}>
            <Text
              style={{
                color: 'black',
                fontSize: 16,
                textAlign: 'center',
                transform: [{translateY: 10}],
              }}>
              {filename}
            </Text>
          </TouchableOpacity> )}
          </View>
          <View style={{position: "absolute", right: "15%"}}>
          <RadioButtonGroup
            containerStyle={{
              alignSelf: "center", flexDirection: "column",
              justifyContent: "space-between",
              marginLeft: 10
            }}
        selected={current}
        onSelected={(value) => setCurrent(value)}
            radioBackground="green"
            disabled={isLoading}
      >
        <RadioButtonItem value="test2" label="" />
        <RadioButtonItem
          value="test"
          label=""
        />
            </RadioButtonGroup>
            </View>
        </View>
        
        <TouchableOpacity
          style={{
            paddingHorizontal: 10,
            height: 40,
            borderColor: 'black',
            borderWidth: 2,
            alignSelf: 'center',
          }}
          disabled={isLoading}
          onPress={() => {
            setDialog2Visible(true);
          }}>
          <Text
            style={{
              color: 'black',
              fontSize: 16,
              textAlign: 'center',
              transform: [{translateY: 7}],
            }}>
            {BatnButtonPlaceholder}
          </Text>
        </TouchableOpacity>
        <Dialog.Container visible={dialog2Visible}>
          <Dialog.Title>انتخاب بطن</Dialog.Title>
          <Dialog.Description>بطن شماره ی چند؟</Dialog.Description>
          <Dialog.Input
            placeholder=""
            inputMode="decimal"
            keyboardType="decimal-pad"
            onChangeText={setBatnDialogInputText}
          />
          <Dialog.Button
            label="انصراف"
            onPress={() => setDialog2Visible(false)}
          />
          <Dialog.Button
            label="تایید"
            onPress={() => {
              setBatnNumber(Number(BatnDialogInputText));
              setBatnButtonPlaceholder(`بطن : ${BatnDialogInputText}`);
              setDialog2Visible(false);
            }}
          />
        </Dialog.Container>
        <View style={styles.copyButtonsContainer}>
          {showCopyButtons && (
            <TouchableOpacity
              style={styles.copyBtnStyle}
              onPress={() => {
                copyToClipboard(3);
              }}>
              <Text style={{color: '#fff', fontSize: 15}}>کپی تعداد حروف</Text>
            </TouchableOpacity>
          )}
          {showCopyButtons && (
            <TouchableOpacity
              style={styles.copyBtnStyle}
              onPress={() => {
                Clipboard.setStringAsync(Object.keys(new_table).map(char => char.repeat(Number(new_table[char]))).join("")).then(() => {
                  Toast.show({
          type: 'success',
          text1: 'پیام',
          text2: 'متن بطن کپی شد ✅',
        });
                })
              }}>
              <Text style={{color: '#fff', fontSize: 15}}>کپی متن بطن</Text>
            </TouchableOpacity>
          )}
          {showCopyButtons && (
            <TouchableOpacity
              style={styles.copyBtnStyle}
              onPress={() => {
                copyToClipboard(2);
              }}>
              <Text style={{color: '#fff', fontSize: 15}}>کپی ابجد بطن</Text>
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity
          style={{
            backgroundColor: isLoading ? '#333' : '#0091EA',
            alignItems: 'center',
            padding: 10,
            width: '40%',
            alignSelf: 'center',
          }}
          onPress={produce}
          disabled={isLoading}>
          <Text style={{color: '#fff', fontSize: 16}}>تولید</Text>
        </TouchableOpacity>
        <View
          style={{
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: keyboardVisible ? 1 : 5,
          }}>
          <View style={styles.abjadButtonRowContainer}>{btns.slice(0, 8)}</View>
          <View style={styles.abjadButtonRowContainer}>
            {btns.slice(8, 16)}
          </View>
          <View style={styles.abjadButtonRowContainer}>
            {btns.slice(16, 24)}
          </View>
          <View style={styles.abjadButtonRowContainer}>
            {btns.slice(24, 32)}
          </View>
          <View style={styles.abjadButtonRowContainer}>
            {btns.slice(32, 41)}
          </View>
          
        </View>
        <Dialog.Container visible={dialogVisibleMeqdar}>
          <Dialog.Title>تغییر مقدار ابجد</Dialog.Title>
          <Dialog.Description>
            مقدار عددی جدید برای حرف "{`${clickedButtonkey}`}" :
          </Dialog.Description>
          <Dialog.Input
            placeholder=""
            inputMode="decimal"
            keyboardType="decimal-pad"
            onChangeText={setDialogInputText}
          />
          <Dialog.Button
            label="انصراف"
            onPress={() => setDialogMeqdarVisible(false)}
          />
          <Dialog.Button label="تایید" onPress={handleOkMeqdar} />
        </Dialog.Container>
        <Dialog.Container visible={dialogVisible}>
          <Dialog.Title>تغییر معادل ابجد</Dialog.Title>
          <Dialog.Description>
            ابجد جدید برای حرف "{`${clickedButtonkey}`}" :
          </Dialog.Description>
          <Dialog.Input
            placeholder=""
            inputMode="text"
            keyboardType="default"
            onChangeText={setDialogInputText}
          />
          <Dialog.Button
            label="انصراف"
            onPress={() => setDialogVisible(false)}
          />
          <Dialog.Button label="تایید" onPress={handleOkHorrofButtonPress} />
        </Dialog.Container>
        <Modal
      animationType="slide"
      transparent={true}
      visible={modalTableVisible}
      onRequestClose={() => {
        setModalTableVisible(false);
      }}
    >
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
        <View style={{ backgroundColor: 'white', padding: 20, borderRadius: 10, width: '80%', maxHeight: '80%' }}>
          <ScrollView>
            <Text style={{ fontSize: 16 }}>
            {  JSON.stringify(new_table, null, 2) }
            </Text>
          </ScrollView>
        </View>
      </View>
    </Modal>
        <Toast config={toastConfig} />
      </ImageBackground>
    </SafeAreaProvider>
  );
}
const styles = StyleSheet.create({
  mainTextInput: {
    color: 'black',
    borderColor: 'black',
    borderWidth: 1,
    padding: 10,
    paddingLeft: 23,
    paddingRight: 23,
    backgroundColor: '#fff',
    maxWidth: '70%',
    minWidth: '70%',
    fontSize: 16,
    alignSelf: 'center',
  },

  copyButtonsContainer: {
    flexDirection: 'row',
    gap: 15,
    alignSelf: 'center',
    alignItems: 'flex-start',
  },
  copyBtnStyle: {
    backgroundColor: '#32cd32',
    padding: 10,
  },
  abjadButtonRowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  abjadBtnStyle: {
    borderColor: 'black',
    borderWidth: 2,
    padding: 5,
    marginRight: 5,
  },
  selectorInputText: {
    backgroundColor: 'midnightblue',
    paddingHorizontal: 10,
    height: 40,
    color: 'white',
    textAlign: 'center',
  },
});
