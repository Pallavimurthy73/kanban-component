import { KanbanBoard } from './components/KanbanBoard/KanbanBoard';

function App() {
  return (
    <KanbanBoard
      columns={[]}
      tasks={{}}
      onTaskMove={() => {}}
      onTaskCreate={() => {}}
      onTaskUpdate={() => {}}
      onTaskDelete={() => {}}
    />
  );
}

export default App;
