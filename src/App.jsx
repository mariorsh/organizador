import React, { useState, useRef } from 'react';
import {
  Users,
  Clock,
  Shuffle,
  Trash2,
  ArrowUp,
  ArrowDown,
  GripVertical,
  Plus,
  Printer,
  FileText
} from 'lucide-react';

export default function App() {
  const [participants, setParticipants] = useState([

  ]);
  const [startTime, setStartTime] = useState('17:30');
  const [interval, setInterval] = useState(10);

  // States for adding
  const [singleName, setSingleName] = useState('');
  const [bulkMode, setBulkMode] = useState(false);
  const [bulkText, setBulkText] = useState('');

  // Drag & Drop State
  const [draggedIndex, setDraggedIndex] = useState(null);

  // Time Calculation Helper
  const calculateTime = (start, index, mins) => {
    if (!start) return '--:--';
    const [hours, minutes] = start.split(':').map(Number);
    const totalMinutes = hours * 60 + minutes + index * mins;
    const newHours = Math.floor(totalMinutes / 60) % 24;
    const newMinutes = totalMinutes % 60;
    return `${String(newHours).padStart(2, '0')}:${String(newMinutes).padStart(2, '0')}`;
  };

  // Actions
  const handleAddSingle = (e) => {
    e.preventDefault();
    if (!singleName.trim()) return;
    setParticipants([...participants, { id: crypto.randomUUID(), name: singleName.trim() }]);
    setSingleName('');
  };

  const handleAddBulk = () => {
    if (!bulkText.trim()) return;
    const names = bulkText.split('\n').filter(n => n.trim() !== '');
    const newParticipants = names.map(name => ({
      id: crypto.randomUUID(),
      name: name.trim()
    }));
    setParticipants([...participants, ...newParticipants]);
    setBulkText('');
    setBulkMode(false);
  };

  const removeParticipant = (id) => {
    setParticipants(participants.filter(p => p.id !== id));
  };

  const shuffleParticipants = () => {
    const shuffled = [...participants].sort(() => Math.random() - 0.5);
    setParticipants(shuffled);
  };

  const moveUp = (index) => {
    if (index === 0) return;
    const newItems = [...participants];
    [newItems[index - 1], newItems[index]] = [newItems[index], newItems[index - 1]];
    setParticipants(newItems);
  };

  const moveDown = (index) => {
    if (index === participants.length - 1) return;
    const newItems = [...participants];
    [newItems[index + 1], newItems[index]] = [newItems[index], newItems[index + 1]];
    setParticipants(newItems);
  };

  // Drag and Drop Handlers
  const handleDragStart = (index) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e, index) => {
    e.preventDefault(); // Necessary to allow dropping
  };

  const handleDrop = (index) => {
    if (draggedIndex === null || draggedIndex === index) return;

    const newItems = [...participants];
    const draggedItem = newItems[draggedIndex];
    newItems.splice(draggedIndex, 1);
    newItems.splice(index, 0, draggedItem);

    setParticipants(newItems);
    setDraggedIndex(null);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans text-gray-800">
      <div className="max-w-5xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100 print:hidden">
          <div>
            <h1 className="text-2xl font-bold text-indigo-900 flex items-center gap-2">
              <Clock className="w-7 h-7 text-indigo-600" />
              Organizador de Defensas
            </h1>
            <p className="text-gray-500 mt-1">Configura y aleatoriza los horarios de tus alumnos fácilmente.</p>
          </div>
          <div className="mt-4 md:mt-0 flex flex-wrap gap-4">
            <div className="flex items-center gap-2 bg-indigo-50 px-3 py-2 rounded-lg border border-indigo-100">
              <label className="text-sm font-medium text-indigo-900">Inicio:</label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="bg-white border border-indigo-200 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div className="flex items-center gap-2 bg-indigo-50 px-3 py-2 rounded-lg border border-indigo-100">
              <label className="text-sm font-medium text-indigo-900">Duración (min):</label>
              <input
                type="number"
                min="1"
                value={interval}
                onChange={(e) => setInterval(Number(e.target.value))}
                className="w-16 bg-white border border-indigo-200 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Left Column: Input Form (Hidden on print) */}
          <div className="lg:col-span-1 space-y-4 print:hidden">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <Users className="w-5 h-5 text-gray-500" />
                  Añadir Participantes
                </h2>
                <button
                  onClick={() => setBulkMode(!bulkMode)}
                  className="text-xs text-indigo-600 font-medium hover:text-indigo-800 flex items-center gap-1"
                >
                  {bulkMode ? 'Añadir uno a uno' : <><FileText className="w-3 h-3" /> Pegar lista</>}
                </button>
              </div>

              {!bulkMode ? (
                <form onSubmit={handleAddSingle} className="flex gap-2">
                  <input
                    type="text"
                    value={singleName}
                    onChange={(e) => setSingleName(e.target.value)}
                    placeholder="Ej. Grupo 1 o Juan Pérez"
                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    type="submit"
                    className="bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700 transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </form>
              ) : (
                <div className="space-y-3">
                  <textarea
                    value={bulkText}
                    onChange={(e) => setBulkText(e.target.value)}
                    placeholder="Pega aquí los nombres, uno por línea..."
                    className="w-full h-32 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                  />
                  <button
                    onClick={handleAddBulk}
                    className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
                  >
                    Añadir Lista Completa
                  </button>
                </div>
              )}
            </div>

            <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100 text-sm text-blue-800">
              <p className="font-semibold mb-1">💡 Consejos:</p>
              <ul className="list-disc pl-4 space-y-1 text-blue-700/80">
                <li>Usa el botón "Aleatorizar" para asignar el orden al azar.</li>
                <li>Puedes arrastrar las filas para reordenarlas manualmente.</li>
                <li>Las horas se recalcularán automáticamente al cambiar el orden.</li>
              </ul>
            </div>
          </div>

          {/* Right Column: The Schedule List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

              <div className="p-4 md:p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                <h2 className="text-xl font-bold text-gray-800">
                  Horario de Defensas ({participants.length})
                </h2>
                <div className="flex gap-2 print:hidden">
                  <button
                    onClick={shuffleParticipants}
                    className="flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-lg hover:bg-amber-200 transition-colors font-medium text-sm"
                  >
                    <Shuffle className="w-4 h-4" />
                    Aleatorizar
                  </button>
                  <button
                    onClick={handlePrint}
                    className="flex items-center gap-2 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition-colors font-medium text-sm"
                  >
                    <Printer className="w-4 h-4" />
                    <span className="hidden sm:inline">Imprimir</span>
                  </button>
                </div>
              </div>

              {participants.length === 0 ? (
                <div className="p-12 text-center text-gray-400 print:hidden">
                  <Users className="w-12 h-12 mx-auto mb-3 opacity-20" />
                  <p>Añade alumnos o grupos para generar el horario.</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {participants.map((p, index) => (
                    <div
                      key={p.id}
                      draggable
                      onDragStart={() => handleDragStart(index)}
                      onDragOver={(e) => handleDragOver(e, index)}
                      onDrop={() => handleDrop(index)}
                      className={`
                        flex items-center p-3 sm:p-4 bg-white transition-all
                        ${draggedIndex === index ? 'opacity-50 bg-gray-50' : 'hover:bg-gray-50'}
                        print:p-2 print:border-b
                      `}
                    >
                      {/* Drag Handle (Hidden on print) */}
                      <div className="cursor-grab active:cursor-grabbing text-gray-300 hover:text-gray-500 pr-3 print:hidden">
                        <GripVertical className="w-5 h-5" />
                      </div>

                      {/* Time Slot */}
                      <div className="w-24 shrink-0">
                        <span className="inline-flex items-center justify-center bg-indigo-100 text-indigo-800 font-mono font-bold px-3 py-1 rounded-md text-sm print:bg-transparent print:border print:border-gray-300">
                          {calculateTime(startTime, index, interval)}
                        </span>
                      </div>

                      {/* Participant Name */}
                      <div className="flex-1 font-medium text-gray-800 truncate px-4 text-sm sm:text-base">
                        {p.name}
                      </div>

                      {/* Actions (Hidden on print) */}
                      <div className="flex items-center gap-1 shrink-0 print:hidden">
                        <button
                          onClick={() => moveUp(index)}
                          disabled={index === 0}
                          className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gray-400"
                          title="Subir"
                        >
                          <ArrowUp className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => moveDown(index)}
                          disabled={index === participants.length - 1}
                          className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gray-400"
                          title="Bajar"
                        >
                          <ArrowDown className="w-4 h-4" />
                        </button>
                        <div className="w-px h-6 bg-gray-200 mx-1"></div>
                        <button
                          onClick={() => removeParticipant(p.id)}
                          className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded"
                          title="Eliminar"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>

            {/* Print Header Preview (Only visible when printing) */}
            <div className="hidden print:block mt-8 text-sm text-gray-500 text-center">
              Horario generado para defensas de proyectos.
              Intervalo: {interval} minutos.
            </div>
          </div>

        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @media print {
          body { background-color: white !important; }
          .print\\:hidden { display: none !important; }
          .print\\:block { display: block !important; }
          .print\\:bg-transparent { background-color: transparent !important; }
          .print\\:border { border-width: 1px !important; }
          .print\\:border-gray-300 { border-color: #d1d5db !important; }
          .print\\:border-b { border-bottom-width: 1px !important; }
          .print\\:p-2 { padding: 0.5rem !important; }
        }
      `}} />
    </div>
  );
}