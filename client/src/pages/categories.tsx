import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Edit, Trash2, Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { apiRequest } from "@/lib/queryClient";
import type { Category } from "@shared/schema";

export default function Categories() {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");

  const queryClient = useQueryClient();

  const { data: categories = [], isLoading } = useQuery({
    queryKey: ["/api/categories"],
  });

  const { data: dishes = [] } = useQuery({
    queryKey: ["/api/dishes"],
  });

  const createCategoryMutation = useMutation({
    mutationFn: async (categoryData: { name: string; icon: string; color: string }) => {
      const response = await apiRequest("POST", "/api/categories", categoryData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      setIsAdding(false);
      setNewCategoryName("");
    },
  });

  const handleStartEdit = (category: Category) => {
    setEditingId(category.id);
    setEditName(category.name);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditName("");
  };

  const handleAddCategory = () => {
    if (!newCategoryName.trim()) return;
    
    const colors = [
      "bg-orange-500", "bg-yellow-500", "bg-blue-500", 
      "bg-green-500", "bg-pink-500", "bg-red-500", "bg-purple-500"
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    createCategoryMutation.mutate({
      name: newCategoryName,
      icon: "fas fa-utensils",
      color: randomColor
    });
  };

  const getCategoryDishCount = (categoryId: number) => {
    return dishes.filter((dish: any) => dish.categoryId === categoryId).length;
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Categories</h1>
            <p className="text-gray-400">Manage food categories</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-6 animate-pulse">
              <div className="w-16 h-16 bg-gray-700 rounded-full mx-auto mb-4"></div>
              <div className="h-4 bg-gray-700 rounded mx-auto mb-2"></div>
              <div className="h-3 bg-gray-700 rounded w-1/2 mx-auto"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Categories</h1>
          <p className="text-gray-400">Manage food categories and organize your menu</p>
        </div>
        <Button 
          className="bg-blue-500 hover:bg-blue-600"
          onClick={() => setIsAdding(true)}
        >
          <Plus className="mr-2" size={16} />
          Add Category
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <span className="text-blue-400 text-xl font-bold">{categories.length}</span>
              </div>
              <div>
                <p className="text-xl font-bold text-white">{categories.length}</p>
                <p className="text-gray-400 text-sm">Total Categories</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <span className="text-green-400 text-xl font-bold">{dishes.length}</span>
              </div>
              <div>
                <p className="text-xl font-bold text-white">{dishes.length}</p>
                <p className="text-gray-400 text-sm">Total Dishes</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                <span className="text-cyan-400 text-xl font-bold">
                  {categories.length > 0 ? Math.round(dishes.length / categories.length) : 0}
                </span>
              </div>
              <div>
                <p className="text-xl font-bold text-white">
                  {categories.length > 0 ? Math.round(dishes.length / categories.length) : 0}
                </p>
                <p className="text-gray-400 text-sm">Avg Dishes/Category</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {isAdding && (
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">Add New Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4">
              <Input
                placeholder="Category name"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                className="bg-gray-900 border-gray-700 text-white"
                onKeyPress={(e) => e.key === 'Enter' && handleAddCategory()}
              />
              <Button
                onClick={handleAddCategory}
                disabled={createCategoryMutation.isPending || !newCategoryName.trim()}
                className="bg-green-500 hover:bg-green-600"
              >
                <Save className="mr-2" size={16} />
                Save
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  setIsAdding(false);
                  setNewCategoryName("");
                }}
                className="text-gray-400"
              >
                <X className="mr-2" size={16} />
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {categories.map((category: Category) => (
          <Card key={category.id} className="bg-gray-800 border-gray-700 hover:bg-gray-750 transition-colors">
            <CardContent className="p-6 text-center">
              <div className={`w-16 h-16 ${category.color} rounded-full mx-auto mb-4 flex items-center justify-center`}>
                <span className="text-white text-2xl">🍽️</span>
              </div>
              
              {editingId === category.id ? (
                <div className="space-y-3">
                  <Input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="bg-gray-900 border-gray-700 text-white text-center"
                    onKeyPress={(e) => e.key === 'Enter' && handleCancelEdit()}
                  />
                  <div className="flex space-x-2">
                    <Button size="sm" onClick={handleCancelEdit} className="bg-green-500 hover:bg-green-600 flex-1">
                      <Save size={12} />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={handleCancelEdit} className="text-gray-400 flex-1">
                      <X size={12} />
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="text-lg font-semibold text-white mb-2">{category.name}</h3>
                  <Badge variant="secondary" className="mb-4">
                    {getCategoryDishCount(category.id)} dishes
                  </Badge>
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleStartEdit(category)}
                      className="text-gray-400 hover:text-white flex-1"
                    >
                      <Edit size={12} className="mr-1" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-gray-400 hover:text-red-400 flex-1"
                    >
                      <Trash2 size={12} className="mr-1" />
                      Delete
                    </Button>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}