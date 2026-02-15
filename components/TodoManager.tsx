
import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  CheckCircle2, 
  Circle, 
  Calendar, 
  AlertCircle, 
  Filter,
  MoreVertical,
  CheckSquare
} from 'lucide-react';
import { Todo } from '../types';

const TodoManager: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem('cp_todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');

  useEffect(() => {
    localStorage.setItem('cp_todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newTodo: Todo = {
      id: Date.now().toString(),
      text: input,
      completed: false,
      priority,
      createdAt: new Date().toISOString()
    };

    setTodos([newTodo, ...todos]);
    setInput('');
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const activeTodos = todos.filter(t => !t.completed);
  const completedTodos = todos.filter(t => t.completed);

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">To-Do Manager</h1>
          <p className="text-slate-500">Plan your day, achieve your goals.</p>
        </div>
        <div className="flex bg-white px-4 py-2 rounded-2xl border border-slate-200 shadow-sm items-center space-x-2">
           <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Progress</span>
           <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
             <div 
               className="h-full bg-indigo-600 transition-all duration-500" 
               style={{ width: `${todos.length === 0 ? 0 : (completedTodos.length / todos.length) * 100}%` }}
             ></div>
           </div>
           <span className="text-xs font-black text-indigo-600">{Math.round(todos.length === 0 ? 0 : (completedTodos.length / todos.length) * 100)}%</span>
        </div>
      </header>

      {/* Input Box */}
      <form onSubmit={addTodo} className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center space-x-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-1 bg-slate-50 border-none px-6 py-4 rounded-2xl text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500 shadow-inner placeholder:text-slate-300"
          />
          <button 
            type="submit"
            className="p-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl transition-all shadow-lg shadow-indigo-100 flex-shrink-0"
          >
            <Plus className="w-6 h-6" />
          </button>
        </div>
        
        <div className="flex items-center space-x-4">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Priority</span>
          <div className="flex space-x-2">
            {(['low', 'medium', 'high'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPriority(p)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold capitalize transition-all border ${
                  priority === p 
                    ? `bg-${p === 'high' ? 'rose' : p === 'medium' ? 'amber' : 'emerald'}-50 border-${p === 'high' ? 'rose' : p === 'medium' ? 'amber' : 'emerald'}-200 text-${p === 'high' ? 'rose' : p === 'medium' ? 'amber' : 'emerald'}-600` 
                    : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </form>

      {/* Lists */}
      <div className="space-y-8">
        {/* Active Tasks */}
        <section className="space-y-4">
          <div className="flex items-center justify-between px-2">
             <h3 className="font-black text-slate-800 flex items-center">
                <AlertCircle className="w-5 h-5 mr-2 text-indigo-500" /> Pending Tasks
                <span className="ml-2 bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-md text-[10px] uppercase font-black">{activeTodos.length}</span>
             </h3>
             <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-slate-200">
               <Filter className="w-5 h-5" />
             </button>
          </div>

          <div className="space-y-3">
            {activeTodos.length === 0 ? (
              <div className="p-10 text-center bg-white border border-dashed border-slate-200 rounded-[2rem]">
                 <CheckSquare className="w-10 h-10 text-slate-200 mx-auto mb-4" />
                 <p className="text-slate-400 font-medium italic">No pending tasks. You're all caught up!</p>
              </div>
            ) : (
              activeTodos.map(todo => (
                <div key={todo.id} className="group flex items-center bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
                  <button onClick={() => toggleTodo(todo.id)} className="p-2 text-slate-300 hover:text-indigo-600 transition-colors">
                    <Circle className="w-6 h-6" />
                  </button>
                  <div className="flex-1 ml-4">
                    <p className="font-bold text-slate-900">{todo.text}</p>
                    <div className="flex items-center space-x-3 mt-1">
                      <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                        todo.priority === 'high' ? 'bg-rose-50 text-rose-600' : todo.priority === 'medium' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'
                      }`}>
                        {todo.priority}
                      </span>
                      <span className="text-[10px] text-slate-400 flex items-center">
                        <Calendar className="w-3 h-3 mr-1" /> {new Date(todo.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => deleteTodo(todo.id)} className="p-2 text-slate-300 hover:text-rose-500 rounded-lg hover:bg-rose-50 transition-all">
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-slate-300 hover:text-slate-600 rounded-lg">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Completed Tasks */}
        {completedTodos.length > 0 && (
          <section className="space-y-4">
            <h3 className="font-black text-slate-400 flex items-center px-2">
               <CheckCircle2 className="w-5 h-5 mr-2 text-slate-300" /> Completed
            </h3>
            <div className="space-y-3 opacity-60">
              {completedTodos.map(todo => (
                <div key={todo.id} className="flex items-center bg-slate-50 p-4 rounded-2xl border border-transparent">
                  <button onClick={() => toggleTodo(todo.id)} className="p-2 text-emerald-500">
                    <CheckCircle2 className="w-6 h-6" />
                  </button>
                  <div className="flex-1 ml-4">
                    <p className="font-bold text-slate-400 line-through">{todo.text}</p>
                  </div>
                  <button onClick={() => deleteTodo(todo.id)} className="p-2 text-slate-300 hover:text-rose-500 rounded-lg">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default TodoManager;
