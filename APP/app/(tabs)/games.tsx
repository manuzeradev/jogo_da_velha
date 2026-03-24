import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useGameContext } from '../../context/GameContext';

export default function GameScreen() {
  const { colorX, colorO } = useGameContext();
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);

  const calculateWinner = (squares: any[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // Linhas
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // Colunas
      [0, 4, 8], [2, 4, 6]             // Diagonais
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const handlePress = (index: number) => {
    if (board[index] || calculateWinner(board)) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  const winner = calculateWinner(board);
  const isDraw = !winner && !board.includes(null);
  
  let statusText = `Vez de: ${isXNext ? 'X' : 'O'}`;
  let statusColor = isXNext ? colorX : colorO;

  if (winner) {
    statusText = `Vencedor: ${winner}`;
    statusColor = winner === 'X' ? colorX : colorO;
  } else if (isDraw) {
    statusText = 'Empate!';
    statusColor = '#333';
  }

  const renderSquare = (index: number) => {
    const value = board[index];
    const color = value === 'X' ? colorX : (value === 'O' ? colorO : '#000');

    return (
      <TouchableOpacity style={styles.square} onPress={() => handlePress(index)}>
        <Text style={[styles.squareText, { color }]}>{value}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.status, { color: statusColor }]}>{statusText}</Text>
      
      <View style={styles.board}>
        <View style={styles.row}>
          {renderSquare(0)}{renderSquare(1)}{renderSquare(2)}
        </View>
        <View style={styles.row}>
          {renderSquare(3)}{renderSquare(4)}{renderSquare(5)}
        </View>
        <View style={styles.row}>
          {renderSquare(6)}{renderSquare(7)}{renderSquare(8)}
        </View>
      </View>

      <TouchableOpacity style={styles.resetButton} onPress={resetGame}>
        <Text style={styles.resetButtonText}>Reiniciar Jogo</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f9f9f9',
  },
  status: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  board: {
    backgroundColor: '#333',
    padding: 5,
    borderRadius: 10,
  },
  row: {
    flexDirection: 'row',
  },
  square: {
    width: 100,
    height: 100,
    backgroundColor: '#fff',
    margin: 5,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  squareText: {
    fontSize: 60,
    fontWeight: 'bold',
  },
  resetButton: {
    marginTop: 40,
    padding: 15,
    backgroundColor: '#333',
    borderRadius: 8,
  },
  resetButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});