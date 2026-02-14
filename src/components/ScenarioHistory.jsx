
import { useEffect, useState } from 'react';
import { History, X, Trash2, Calendar, ChevronRight } from 'lucide-react';
import { getUserScenarios, deleteScenario } from '../utils/firestore';
import { useAuth } from '../contexts/AuthContext';

export default function ScenarioHistory({ isOpen, onClose, onLoad }) {
  const { currentUser } = useAuth();
  const [scenarios, setScenarios] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && currentUser) {
      loadScenarios();
    }
  }, [isOpen, currentUser]);

  const loadScenarios = async () => {
    try {
      setLoading(true);
      const data = await getUserScenarios(currentUser.uid);
      setScenarios(data);
    } catch (error) {
      console.error('Failed to load scenarios', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this scenario?')) return;
    
    try {
      await deleteScenario(currentUser.uid, id);
      setScenarios(scenarios.filter(s => s.id !== id));
    } catch (error) {
      console.error('Failed to delete scenario', error);
    }
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar Panel */}
      <div className={`fixed inset-y-0 right-0 w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="h-full flex flex-col">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <History className="w-4 h-4 text-primary-600" />
              History
            </h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {loading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
              </div>
            ) : scenarios.length === 0 ? (
              <div className="text-center py-8 text-gray-500 text-sm">
                <History className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                No saved scenarios yet.
              </div>
            ) : (
              scenarios.map((scenario) => (
                <div 
                  key={scenario.id}
                  onClick={() => {
                    onLoad(scenario);
                    onClose();
                  }}
                  className="group relative p-3 rounded-lg border border-gray-200 hover:border-primary-300 hover:bg-primary-50 cursor-pointer transition-all"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-medium text-gray-900 group-hover:text-primary-700">
                        {scenario.name}
                      </h4>
                      <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
                        <Calendar className="w-3 h-3" />
                        {scenario.createdAt?.seconds 
                          ? new Date(scenario.createdAt.seconds * 1000).toLocaleDateString()
                          : 'Just now'}
                      </div>
                    </div>
                    <button 
                      onClick={(e) => handleDelete(e, scenario.id)}
                      className="opacity-0 group-hover:opacity-100 p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-all"
                      title="Delete scenario"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
}
