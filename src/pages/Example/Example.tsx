// Example Component - How to use Redux with async thunks
import { useEffect } from 'react';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { fetchItems, createItem, updateItem, deleteItem } from '@/redux/example/exampleThunk';
import Loader from '@/components/common/Loader';

const Example = () => {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector((state) => state.example);

  useEffect(() => {
    // Fetch items on component mount
    dispatch(fetchItems());
  }, [dispatch]);

  const handleCreate = () => {
    dispatch(createItem({
      title: 'New Item',
      description: 'This is a new item'
    }));
  };

  const handleUpdate = (id: number) => {
    dispatch(updateItem({
      id,
      item: { title: 'Updated Item' }
    }));
  };

  const handleDelete = (id: number) => {
    dispatch(deleteItem(id));
  };

  if (loading) return <Loader />;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Example Redux Setup</h1>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <button
        onClick={handleCreate}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4 hover:bg-blue-600"
      >
        Create New Item
      </button>

      <div className="grid gap-4">
        {items.map((item) => (
          <div key={item.id} className="border p-4 rounded shadow">
            <h2 className="text-xl font-semibold">{item.title}</h2>
            <p className="text-gray-600">{item.description}</p>
            <div className="mt-2 space-x-2">
              <button
                onClick={() => handleUpdate(item.id)}
                className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
              >
                Update
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Example;
