import { useState } from 'react';
import {
  Button,
  Modal,
  Text,
  FlatList,
  View,
  StyleSheet,
  TextInput
} from 'react-native';
import { maxLength, fakeListMap, generate_uuid } from '../utils/utils';
import { globalStyles } from '../assets/styles/styles';

export default function TodoList() {
  const [items, setItems] = useState(fakeListMap);
  const [isModalVisible, setModalVisible] = useState(false);
  const [newToDoItem, setNewToDoItem] = useState('');
  const [isFormTouched, setFormTouched] = useState(false);
  const [isCorrectValueLength, setIsCorrectValueLength] = useState(null);
  const [isUnique, setIsUnique] = useState(null);

  const addToDoItem = function (text) {
    setFormTouched(true);
    const newValue = text.trim();
    setIsCorrectValueLength(newValue.length > 0);
    setIsUnique(true);
    if (newValue.length > 0) {
      const isUniqueElement = items.find((item) => item.text === newValue);
      setIsUnique(!isUniqueElement);
      if (isUnique) {
        items.push({
          text: newValue,
          key: generate_uuid()
        });
        resetModalData();
      }
    }
  };
  const resetModalData = function () {
    setModalVisible(false);
    setNewToDoItem('');
    setFormTouched(false);
    setIsCorrectValueLength(null);
    setIsUnique(null);
  };
  const deleteToDoItem = (key) =>
    setItems((current) =>
      current.filter((item) => {
        return item.key !== key;
      })
    );

  return (
    <View style={{ flex: 1, marginBottom: 50 }}>
      {items.length === maxLength ? (
        <Text style={globalStyles.h3}>Список дел заполнен!</Text>
      ) : (
        <Button
          style={styles.button}
          color="#f194ff"
          title="Добавить дело"
          onPress={() => {
            setNewToDoItem('');
            setModalVisible(true);
          }}
        />
      )}
      <FlatList
        data={items}
        renderItem={({ item }) => (
          <Text
            style={styles.todoItem}
            onPress={() => deleteToDoItem(item.key)}
          >
            {item.text}
          </Text>
        )}
        keyExtractor={(item) => item.key}
        ListEmptyComponent={
          <Text style={globalStyles.h2}>Дела не запланированы!</Text>
        }
        style={styles.toDoList}
      />
      <Modal
        animationType={'slide'}
        transparent={false}
        visible={isModalVisible}
      >
        <View style={{ paddingLeft: 20, paddingRight: 20 }}>
          <Text style={globalStyles.h1}>Добавить дело</Text>
          <TextInput
            placeholder="Сделать что-то"
            style={{
              marginTop: 50,
              marginBottom: 50,
              paddingTop: 10,
              paddingBottom: 10,
              paddingLeft: 10,
              borderRadius: 5,
              borderWidth: 1
            }}
            value={newToDoItem}
            onChangeText={setNewToDoItem}
            returnKeyType="done"
          />
          <View>
            <Button
              title="OK"
              color="#00ff00"
              onPress={() => addToDoItem(newToDoItem)}
            />
            <Button
              title="Отмена"
              color="#ff0000"
              onPress={() => resetModalData()}
            />
          </View>
          {
            <View>
              <Text style={{ color: '#ff0000' }}>
                {isFormTouched && !isCorrectValueLength
                  ? 'Пожалуйста, введите значение'
                  : ''}
              </Text>
              <Text style={{ color: '#ff0000' }}>
                {isFormTouched && !isUnique ? 'Элемент уже есть в списке' : ''}
              </Text>
            </View>
          }
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  toDoList: {
    marginTop: 50
  },
  todoItem: {
    fontSize: 16,
    borderRadius: 5,
    borderColor: '#333',
    borderWidth: 1,
    marginTop: 20,
    padding: 40,
    textAlign: 'center'
  },
  fixToText: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between'
  }
});
