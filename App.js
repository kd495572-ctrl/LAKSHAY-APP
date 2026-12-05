import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  TextInput,
  Alert
} from 'react-native';

export default function App() {
  const [seconds, setSeconds] = useState(1500);
  const [running, setRunning] = useState(false);
  const [activeTool, setActiveTool] = useState('Home');
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  useEffect(() => {
    let timer;

    if (running && seconds > 0) {
      timer = setInterval(() => {
        setSeconds(s => s - 1);
      }, 1000);
    } else if (seconds === 0) {
      setRunning(false);
      Alert.alert('EKLAVYA', 'Focus session completed!');
    }

    return () => clearInterval(timer);
  }, [running, seconds]);

  const formatTime = () => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;

    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const openTool = (tool) => {
setActiveTool(tool);
};
    if (tool === 'App Control' || tool === 'Voice Assistant') {
      Alert.alert(
        tool,
        'This feature requires additional Android integration.'
      );
    } else {
      setActiveTool(tool);
    }
  };

  const addTask = () => {
    if (!newTask.trim()) {
      Alert.alert('EKLAVYA', 'Please enter a task.');
      return;
    }

    setTasks([
      ...tasks,
      {
        id: Date.now().toString(),
        title: newTask.trim(),
        completed: false
      }
    ]);

    setNewTask('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const resetTimer = () => {
    setRunning(false);
    setSeconds(1500);
  };

  const features = [
    ['⚙️', 'App Control', 'Manage distractions'],
    ['🎙️', 'Voice Assistant', 'Voice commands'],
    ['📚', 'Study Manager', 'Manage your studies'],
    ['🎯', 'Focus Mode', 'Stay focused']
  ];

  const HomeScreen = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      <Text style={styles.logo}>EKLAVYA</Text>
      <Text style={styles.subtitle}>FOCUS • DISCIPLINE • SUCCESS</Text>

      <View style={styles.timerBox}>
        <Text style={styles.heading}>FOCUS TIMER</Text>
        <Text style={styles.timer}>{formatTime()}</Text>

        <View style={styles.row}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => setRunning(!running)}
          >
            <Text style={styles.buttonText}>
              {running ? 'PAUSE' : 'START'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.resetButton}
            onPress={resetTimer}
          >
            <Text style={styles.buttonText}>RESET</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.sectionTitle}>YOUR TOOLS</Text>

      {features.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          onPress={() => openTool(item[1])}
        >
          <Text style={styles.icon}>{item[0]}</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>{item[1]}</Text>
            <Text style={styles.cardSubtitle}>{item[2]}</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );

  const StudyScreen = () => (
    <ScrollView>
      <Text style={styles.logo}>STUDY MANAGER</Text>
      <Text style={styles.subtitle}>PLAN YOUR SUCCESS</Text>

      <View style={styles.inputBox}>
        <TextInput
          style={styles.input}
          placeholder="Enter your study task"
          placeholderTextColor="#888"
          value={newTask}
          onChangeText={setNewTask}
        />

        <TouchableOpacity style={styles.button} onPress={addTask}>
          <Text style={styles.buttonText}>ADD TASK</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>
        MY TASKS ({tasks.length})
      </Text>

      {tasks.map(task => (
        <View key={task.id} style={styles.taskCard}>
          <TouchableOpacity
            style={{ flex: 1 }}
            onPress={() => toggleTask(task.id)}
          >
            <Text style={[
              styles.taskText,
              task.completed && styles.completedTask
            ]}>
              {task.completed ? '✅ ' : '⬜ '}
              {task.title}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => deleteTask(task.id)}>
            <Text style={styles.deleteText}>DELETE</Text>
          </TouchableOpacity>
        </View>
      ))}

      {tasks.length === 0 && (
        <Text style={styles.emptyText}>
          No tasks yet. Add your first task!
        </Text>
      )}
    </ScrollView>
  );

  const FocusScreen = () => (
    <View style={styles.focusContainer}>
      <Text style={styles.logo}>FOCUS MODE</Text>
      <Text style={styles.subtitle}>STAY CONSISTENT</Text>

      <Text style={styles.timer}>{formatTime()}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setRunning(!running)}
      >
        <Text style={styles.buttonText}>
          {running ? 'PAUSE' : 'START FOCUS'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.resetButton}
        onPress={resetTimer}
      >
        <Text style={styles.buttonText}>RESET TIMER</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#080D18" />

      {activeTool === 'Home' && <HomeScreen />}
      {activeTool === 'Study Manager' && <StudyScreen />}
      {activeTool === 'Focus Mode' && <FocusScreen />}

      {activeTool !== 'Home' && (
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => {
            setRunning(false);
            setActiveTool('Home');
          }}
        >
          <Text style={styles.buttonText}>← BACK TO HOME</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080D18',
    padding: 20
  },
  logo: {
    color: '#F5B942',
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 25
  },
  subtitle: {
    color: '#8D9AAF',
    textAlign: 'center',
    fontSize: 11,
    letterSpacing: 2,
    marginBottom: 25
  },
  timerBox: {
    backgroundColor: '#151E30',
    padding: 25,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 30
  },
  heading: {
    color: '#F5B942',
    fontWeight: 'bold',
    fontSize: 16
  },
  timer: {
    color: 'white',
    fontSize: 55,
    fontWeight: 'bold',
    marginVertical: 20
  },
  row: {
    flexDirection: 'row',
    gap: 12
  },
  button: {
    backgroundColor: '#F5B942',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 8
  },
  resetButton: {
    backgroundColor: '#29364D',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 8
  },
  buttonText: {
    color: '#080D18',
    fontWeight: 'bold'
  },
  sectionTitle: {
    color: '#F5B942',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 15,
    marginTop: 10
  },
  card: {
    backgroundColor: '#151E30',
    padding: 18,
    borderRadius: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center'
  },
  icon: {
    fontSize: 27,
    marginRight: 15
  },
  cardTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  cardSubtitle: {
    color: '#8D9AAF',
    fontSize: 12,
    marginTop: 4
  },
  arrow: {
    color: '#F5B942',
    fontSize: 28
  },
  inputBox: {
    backgroundColor: '#151E30',
    padding: 15,
    borderRadius: 15,
    marginBottom: 20
  },
  input: {
    color: 'white',
    backgroundColor: '#29364D',
    padding: 13,
    borderRadius: 10,
    marginBottom: 10
  },
  taskCard: {
    backgroundColor: '#151E30',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center'
  },
  taskText: {
    color: 'white',
    fontSize: 15
  },
  completedTask: {
    color: '#7EAA85',
    textDecorationLine: 'line-through'
  },
  deleteText: {
    color: '#FF7777',
    fontSize: 11,
    fontWeight: 'bold'
  },
  emptyText: {
    color: '#8D9AAF',
    textAlign: 'center',
    marginTop: 25
  },
  focusContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  backButton: {
    backgroundColor: '#29364D',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 10
  }
});