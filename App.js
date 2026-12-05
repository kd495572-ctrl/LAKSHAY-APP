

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
  const [taskInput, setTaskInput] = useState('');
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    let timer;

    if (running && seconds > 0) {
      timer = setInterval(() => {
        setSeconds(s => s - 1);
      }, 1000);
    }

    if (seconds === 0 && running) {
      setRunning(false);
      Alert.alert('Focus Complete!', 'Great work! Your session is complete.');
    }

    return () => clearInterval(timer);
  }, [running, seconds]);

  const formatTime = () => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const addTask = () => {
    if (!taskInput.trim()) {
      Alert.alert('Empty Task', 'Please enter a subject or task.');
      return;
    }

    setTasks(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        name: taskInput.trim(),
        done: false
      }
    ]);

    setTaskInput('');
  };

  const toggleTask = (id) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  };

  const openTool = (tool) => {
    if (tool === 'App Control') {
      Alert.alert(
        'App Control',
        'App blocking requires Android native permissions. This feature will be added in a later development stage.'
      );
    } else if (tool === 'Voice Assistant') {
      Alert.alert(
        'Voice Assistant',
        'Voice commands and microphone integration will be added in a later development stage.'
      );
    } else {
      setActiveTool(tool);
    }
  };

  const goHome = () => {
    setActiveTool('Home');
  };

  const features = [
    ['📱', 'App Control', 'Manage distractions'],
    ['🎙️', 'Voice Assistant', 'Voice commands'],
    ['📚', 'Study Manager', 'Manage your studies'],
    ['🎯', 'Focus Mode', 'Stay focused']
  ];

  const completedTasks = tasks.filter(t => t.done).length;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#080D18" />

      <ScrollView keyboardShouldPersistTaps="handled">

        <View style={styles.header}>
          <Text style={styles.logo}>EKLAVYA</Text>
          <Text style={styles.tagline}>
            YOUR GOAL. YOUR DISCIPLINE.
          </Text>
        </View>

        {activeTool === 'Home' && (
          <>
            <View style={styles.welcome}>
              <Text style={styles.heading}>Welcome Back!</Text>
              <Text style={styles.subheading}>
                Every second takes you closer to your goal.
              </Text>
            </View>

            <Timer
              seconds={seconds}
              running={running}
              formatTime={formatTime}
              setRunning={setRunning}
              setSeconds={setSeconds}
            />

            <Text style={styles.sectionTitle}>YOUR TOOLS</Text>

            {features.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.card}
                activeOpacity={0.7}
                onPress={() => openTool(item[1])}
              >
                <Text style={styles.icon}>{item[0]}</Text>

                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>{item[1]}</Text>
                  <Text style={styles.cardSub}>{item[2]}</Text>
                </View>

                <Text style={styles.arrow}>›</Text>
              </TouchableOpacity>
            ))}
          </>
        )}

        {activeTool === 'Study Manager' && (
          <View style={styles.panel}>
            <Text style={styles.heading}>📚 Study Manager</Text>
            <Text style={styles.subheading}>
              Plan your daily studies.
            </Text>

            <View style={styles.stats}>
              <Text style={styles.statsText}>
                Total Tasks: {tasks.length}
              </Text>

              <Text style={styles.statsText}>
                Completed: {completedTasks}
              </Text>
            </View>

            <TextInput
              style={styles.input}
              placeholder="Enter subject or task..."
              placeholderTextColor="#94A3B8"
              value={taskInput}
              onChangeText={setTaskInput}
            />

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={addTask}
            >
              <Text style={styles.buttonText}>+ ADD TASK</Text>
            </TouchableOpacity>

            <Text style={styles.sectionTitle}>YOUR TASKS</Text>

            {tasks.length === 0 ? (
              <Text style={styles.cardSub}>
                No tasks yet. Add your first study task!
              </Text>
            ) : (
              tasks.map(task => (
                <TouchableOpacity
                  key={task.id}
                  style={styles.task}
                  onPress={() => toggleTask(task.id)}
                >
                  <Text style={styles.taskIcon}>
                    {task.done ? '✅' : '⬜'}
                  </Text>

                  <Text
                    style={[
                      styles.cardTitle,
                      task.done && styles.completed
                    ]}
                  >
                    {task.name}
                  </Text>
                </TouchableOpacity>
              ))
            )}
          </View>
        )}

        {activeTool === 'Focus Mode' && (
          <View style={styles.panel}>
            <Text style={styles.heading}>🎯 Focus Mode</Text>

            <Text style={styles.subheading}>
              Concentrate on one goal at a time.
            </Text>

            <Timer
              seconds={seconds}
              running={running}
              formatTime={formatTime}
              setRunning={setRunning}
              setSeconds={setSeconds}
            />

            <Text style={styles.cardSub}>
              Keep your attention on your studies.
            </Text>
          </View>
        )}

        {activeTool !== 'Home' && (
          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={goHome}
            >
              <Text style={styles.buttonText}>← BACK TO HOME</Text>
            </TouchableOpacity>

            <Text style={styles.footerText}>
              DISCIPLINE IS THE KEY TO SUCCESS
            </Text>

            <Text style={styles.version}>EKLAVYA v1.2</Text>
          </View>
        )}

        {activeTool === 'Home' && (
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              DISCIPLINE IS THE KEY TO SUCCESS
            </Text>
            <Text style={styles.version}>EKLAVYA v1.2</Text>
          </View>
        )}

      </ScrollView>
    </View>
  );
}

function Timer({ seconds, running, formatTime, setRunning, setSeconds }) {
  return (
    <View style={styles.timerBox}>
      <Text style={styles.timerTitle}>FOCUS TIMER</Text>

      <Text style={styles.timer}>{formatTime()}</Text>

      <View style={styles.buttons}>
        <TouchableOpacity
          style={styles.startButton}
          onPress={() => setRunning(!running)}
        >
          <Text style={styles.buttonText}>
            {running ? 'PAUSE' : 'START'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.resetButton}
          onPress={() => {
            setRunning(false);
            setSeconds(1500);
          }}
        >
          <Text style={styles.buttonText}>RESET</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080D18',
    paddingHorizontal: 20
  },
  header: {
    marginTop: 35,
    alignItems: 'center'
  },
  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#38BDF8',
    letterSpacing: 5
  },
  tagline: {
    color: '#94A3B8',
    fontSize: 10,
    letterSpacing: 2,
    marginTop: 6
  },
  welcome: {
    marginTop: 35
  },
  heading: {
    fontSize: 25,
    color: 'white',
    fontWeight: 'bold'
  },
  subheading: {
    color: '#94A3B8',
    marginTop: 8
  },
  timerBox: {
    backgroundColor: '#151F32',
    borderRadius: 20,
    padding: 25,
    marginTop: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#263B5A'
  },
  timerTitle: {
    color: '#38BDF8',
    letterSpacing: 3,
    fontWeight: 'bold'
  },
  timer: {
    color: 'white',
    fontSize: 55,
    fontWeight: 'bold',
    marginVertical: 20
  },
  buttons: {
    flexDirection: 'row',
    gap: 12
  },
  startButton: {
    backgroundColor: '#0284C7',
    paddingVertical: 13,
    paddingHorizontal: 30,
    borderRadius: 10
  },
  resetButton: {
    backgroundColor: '#334155',
    paddingVertical: 13,
    paddingHorizontal: 30,
    borderRadius: 10
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold'
  },
  sectionTitle: {
    color: 'white',
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 35,
    marginBottom: 15
  },
  card: {
    backgroundColor: '#151F32',
    padding: 18,
    borderRadius: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#263B5A'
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
  cardSub: {
    color: '#94A3B8',
    marginTop: 8,
    fontSize: 12
  },
  arrow: {
    color: '#38BDF8',
    fontSize: 27
  },
  footer: {
    alignItems: 'center',
    marginVertical: 35
  },
  footerText: {
    color: '#38BDF8',
    fontSize: 10,
    letterSpacing: 1
  },
  version: {
    color: '#64748B',
    marginTop: 10
  },
  panel: {
    marginTop: 35
  },
  input: {
    backgroundColor: '#151F32',
    borderColor: '#263B5A',
    borderWidth: 1,
    borderRadius: 10,
    padding: 15,
    color: 'white',
    marginTop: 25,
    fontSize: 15
  },
  primaryButton: {
    backgroundColor: '#0284C7',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25
  },
  statsText: {
    color: '#38BDF8',
    fontWeight: 'bold'
  },
  task: {
    backgroundColor: '#151F32',
    padding: 17,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center'
  },
  taskIcon: {
    marginRight: 12,
    fontSize: 18
  },
  completed: {
    textDecorationLine: 'line-through',
    color: '#64748B'
  },
  backButton: {
    backgroundColor: '#334155',
    padding: 14,
    borderRadius: 10,
    marginBottom: 25
  }
});

   
    