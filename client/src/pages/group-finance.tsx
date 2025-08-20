import { useState, useEffect, type ChangeEvent } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import type { Group, GroupMember, GroupExpense } from "@/types/group";
import { mockGroups } from "@/data/mock-groups";
import {
  Plus,
  Users,
  IndianRupee,
  Clock,
  UserPlus,
  Receipt,
  Crown,
  Copy,
  Send,
  AlertCircle,
  CheckCircle,
  QrCodeIcon as QrCode,
  ArrowRight
} from "lucide-react";

interface CreateGroupFormData {
  name: string;
  description: string;
  members: string[];
}

interface SplitBillFormData {
  amount: number;
  description: string;
  splitWith: string[];
}

const user = {
  id: "1",
  name: "Rahul",
  avatar: "/avatars/rahul.jpg",
  username: "rahul.kumar"
};

export default function GroupFinance(): JSX.Element {
  type InputEvent = React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>;
  type FormEvent = React.FormEvent<HTMLFormElement>;
  const { toast } = useToast();

  // Debug log to verify data
  useEffect(() => {
    console.log("Mock Groups loaded:", mockGroups);
  }, []);
  const [isCreateGroupOpen, setIsCreateGroupOpen] = useState(false);
  const [isSplitBillOpen, setIsSplitBillOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [newMemberEmail, setNewMemberEmail] = useState("");
  const [formData, setFormData] = useState<CreateGroupFormData>({
    name: "",
    description: "",
    members: []
  });
  const [splitBillData, setSplitBillData] = useState<SplitBillFormData>({
    amount: 0,
    description: "",
    splitWith: []
  });

  const handleSubmitGroup = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!formData.name) {
      toast({
        title: "Missing Information",
        description: "Please enter a group name",
        variant: "destructive",
      });
      return;
    }
    
    toast({
      title: "Group created!",
      description: "You can now start adding expenses."
    });

    setIsCreateGroupOpen(false);
    setFormData({
      name: "",
      description: "",
      members: []
    });
  };

  const handleSplitBill = () => {
    if (!splitBillData.amount || !splitBillData.description) return;

    toast({
      title: "Bill split successfully!",
      description: "Everyone has been notified."
    });

    setIsSplitBillOpen(false);
    setSplitBillData({
      amount: 0,
      description: "",
      splitWith: []
    });
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, field: keyof CreateGroupFormData) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
  };

  return (
    <div className="container py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Group Finance</h1>
          <p className="text-muted-foreground">Split bills and manage group expenses with friends</p>
        </div>
        <Dialog open={isCreateGroupOpen} onOpenChange={setIsCreateGroupOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Create Group
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Group</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Group Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange(e, 'name')}
                  placeholder="Weekend Trip, Hostel Room, etc."
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange(e, 'description')}
                  placeholder="What's this group for?"
                />
              </div>
              </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockGroups.map((group) => (
          <Card key={group.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {group.name}
                <Badge>₹{group.totalAmount}</Badge>
              </CardTitle>
              <CardDescription>{group.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex -space-x-2">
                  {group.members.map((member) => (
                    <Avatar key={member.id} className="border-2 border-background">
                      <AvatarImage src={member.avatar} />
                      <AvatarFallback>{member.name[0]}</AvatarFallback>
                    </Avatar>
                  ))}
                  <Button variant="ghost" size="icon" className="ml-2">
                    <UserPlus className="w-4 h-4" />
                  </Button>
                </div>
                <Separator />
                <div className="space-y-2">
                  {group.expenses.slice(0, 2).map((expense) => (
                    <div key={expense.id} className="flex items-center justify-between text-sm">
                      <span>{expense.description}</span>
                      <Badge>₹{expense.amount}</Badge>
                    </div>
                  ))}
                  {group.expenses.length > 2 && (
                    <Button variant="link" className="w-full p-0">
                      View all expenses
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  )}
                </div>
                <Button 
                  className="w-full" 
                  variant="outline" 
                  onClick={() => {
                    setSelectedGroup(group);
                    setIsSplitBillOpen(true);
                  }}
                >
                  <Receipt className="w-4 h-4 mr-2" />
                  Split a Bill
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={isSplitBillOpen} onOpenChange={setIsSplitBillOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Split a Bill</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="amount">Amount</Label>
              <div className="relative">
                <IndianRupee className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  id="amount"
                  type="number"
                  className="pl-9"
                  placeholder="0.00"
                  value={splitBillData.amount || ''}
                  onChange={(e) => setSplitBillData(prev => ({
                    ...prev,
                    amount: parseFloat(e.target.value) || 0
                  }))}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                placeholder="What's this expense for?"
                value={splitBillData.description}
                onChange={(e) => setSplitBillData(prev => ({
                  ...prev,
                  description: e.target.value
                }))}
              />
            </div>
            {selectedGroup && (
              <div>
                <Label>Split Between</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedGroup.members.map((member) => (
                    <Badge key={member.id} className="gap-2">
                      {member.name}
                      <button 
                        className="hover:text-destructive"
                        onClick={() => setSplitBillData(prev => ({
                          ...prev,
                          splitWith: prev.splitWith.filter(id => id !== member.id)
                        }))}
                      >
                        ×
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
            )}
            <Button className="w-full" onClick={handleSplitBill}>
              Split Bill
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );

  // Using mock data for prototype

  const handleCloseCreateGroup = () => {
    setIsCreateGroupOpen(false);
    setFormData({ name: "", description: "", members: [] });
  };

  // Removed duplicate handleCreateGroup in favor of handleSubmitGroup

  const addMember = () => {
    if (newMemberEmail.trim() && !formData.members.includes(newMemberEmail)) {
      setFormData({
        ...formData,
        members: [...formData.members, newMemberEmail]
      });
      setNewMemberEmail("");
    }
  };

  const removeMember = (memberToRemove: string) => {
    setFormData({
      ...formData,
      members: formData.members.filter(member => member !== memberToRemove)
    });
  };

  const formatCurrency = (amount: number) => `₹${Math.round(amount).toLocaleString()}`;

  // Mock group data since we have basic storage
  const mockGroupData = [
    {
      id: "group-1",
      name: "Hostel Room 201",
      description: "Roommate expenses",
      members: ["user1", "user2", "user3"],
      totalExpenses: "1200.00",
      isSettled: true,
      lastExpense: "Internet Bill - ₹500",
      memberAvatars: [
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=32&h=32&fit=crop&crop=face"
      ]
    },
    {
      id: "group-2", 
      name: "Study Group",
      description: "Shared study materials and snacks",
      members: ["user1", "user2", "user3", "user4", "user5"],
      totalExpenses: "2400.00",
      isSettled: false,
      lastExpense: "Group Study Snacks - ₹600",
      pendingAmount: "120.00",
      memberAvatars: [
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face"
      ]
    }
  ];

  const [groups, setGroups] = useState<Group[]>([]);
  const allGroups = [...groups, ...mockGroups];

  const recentContacts = [
    { name: "Rahul", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=48&h=48&fit=crop&crop=face" },
    { name: "Priya", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=48&h=48&fit=crop&crop=face" },
    { name: "Vikram", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=48&h=48&fit=crop&crop=face" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-20 lg:pb-8">
      {/* Header */}
      <motion.div className="mb-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Group Finance</h1>
            <p className="text-gray-600">Manage shared expenses with friends and roommates</p>
          </div>
          <Button 
            className="finpal-button-secondary"
            onClick={() => setIsCreateGroupOpen(true)}
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Group
          </Button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Groups List */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2"
        >
          <Card className="finpal-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Your Groups ({allGroups.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {allGroups.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-gray-600 mb-2">No groups yet</p>
                    <p className="text-sm text-gray-500 mb-4">
                      Create your first group to start sharing expenses
                    </p>
                    <Button 
                      className="finpal-button-primary"
                      onClick={() => setIsCreateGroupOpen(true)}
                    >
                      Create Your First Group
                    </Button>
                  </div>
                ) : (
                  allGroups.map((group) => (
                    <Card key={group.id} className="border border-gray-200 hover:shadow-md transition-all duration-300 cursor-pointer">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <h4 className="font-medium text-gray-800">{group.name}</h4>
                            <Crown className="w-4 h-4 text-yellow-500" />
                          </div>
                          <Badge 
                            variant={group.isSettled ? "default" : "destructive"}
                            className={group.isSettled ? "bg-green-100 text-green-800" : ""}
                          >
                            {group.isSettled ? "All Settled" : `₹${group.pendingAmount} pending`}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="flex -space-x-2">
                            {group.memberAvatars?.slice(0, 4).map((avatar, index) => (
                              <Avatar key={index} className="w-8 h-8 border-2 border-white">
                                <AvatarImage src={avatar} />
                                <AvatarFallback>M{index + 1}</AvatarFallback>
                              </Avatar>
                            ))}
                            {(group.memberAvatars?.length || 0) > 4 && (
                              <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center">
                                <span className="text-xs text-gray-600">+{(group.memberAvatars?.length || 0) - 4}</span>
                              </div>
                            )}
                          </div>
                          <span className="text-sm text-gray-600">
                            {group.members?.length || 0} members
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-600">
                            <span>Last: {group.lastExpense}</span>
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              <Receipt className="w-4 h-4 mr-1" />
                              View
                            </Button>
                            <Button 
                              size="sm" 
                              className="finpal-button-primary"
                              onClick={() => {
                                setSelectedGroup(group);
                                setIsSplitBillOpen(true);
                              }}
                            >
                              Split Bill
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* UPI Integration & Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          {/* UPI Quick Payments */}
          <Card className="finpal-card">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Quick Payments</span>
                <QrCode className="w-5 h-5 text-gray-400" />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* UPI ID */}
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Your UPI ID</p>
                    <p className="font-medium text-gray-800">{user?.username || "arjun.kumar"}@paytm</p>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={() => {
                      navigator.clipboard.writeText(`${user?.username || "arjun.kumar"}@paytm`);
                      toast({ title: "UPI ID copied!" });
                    }}
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Recent Contacts */}
              <div>
                <h4 className="font-medium text-gray-700 mb-3">Recent Contacts</h4>
                <div className="grid grid-cols-4 gap-3">
                  {recentContacts.map((contact, index) => (
                    <div key={index} className="text-center cursor-pointer hover:opacity-75 transition-opacity">
                      <Avatar className="w-12 h-12 mx-auto mb-1">
                        <AvatarImage src={contact.avatar} />
                        <AvatarFallback>{contact.name[0]}</AvatarFallback>
                      </Avatar>
                      <p className="text-xs text-gray-600">{contact.name}</p>
                    </div>
                  ))}
                  <div className="text-center cursor-pointer hover:opacity-75 transition-opacity">
                    <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-1">
                      <Plus className="w-5 h-5 text-gray-500" />
                    </div>
                    <p className="text-xs text-gray-600">Add</p>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-3">
                <Button className="bg-green-500 hover:bg-green-600 text-white">
                  <Send className="w-4 h-4 mr-2" />
                  Send Money
                </Button>
                <Button className="bg-blue-500 hover:bg-blue-600 text-white">
                  <Receipt className="w-4 h-4 mr-2" />
                  Request
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Settlement Reminders */}
          <Card className="finpal-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="w-5 h-5 mr-2 text-orange-500" />
                Pending Settlements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <AlertCircle className="w-5 h-5 text-orange-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-orange-800">Study Group</p>
                    <p className="text-xs text-orange-700">You owe ₹120 for snacks</p>
                  </div>
                  <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-white">
                    Pay Now
                  </Button>
                </div>
                
                <div className="text-center py-4">
                  <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">All other groups are settled! 🎉</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Group Statistics */}
          <Card className="finpal-card">
            <CardHeader>
              <CardTitle>Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Total Groups</span>
                <span className="font-semibold">{allGroups.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Active Members</span>
                <span className="font-semibold">12</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">This Month</span>
                <span className="font-semibold text-green-600">₹2,400</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Pending</span>
                <span className="font-semibold text-orange-600">₹120</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Create Group Modal */}
      <Dialog open={isCreateGroupOpen} onOpenChange={handleCloseCreateGroup}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Create New Group</DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleSubmitGroup} className="space-y-4">
            <div>
              <Label htmlFor="group-name">Group Name</Label>
              <Input
                id="group-name"
                placeholder="e.g., Hostel Room 301"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="finpal-input mt-1"
                required
              />
            </div>

            <div>
              <Label htmlFor="group-description">Description (Optional)</Label>
              <Textarea
                id="group-description"
                placeholder="What expenses will you share?"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="finpal-input mt-1"
              />
            </div>

            <div>
              <Label>Add Members</Label>
              <div className="flex space-x-2 mt-1">
                <Input
                  placeholder="Enter email or phone"
                  value={newMemberEmail}
                  onChange={(e) => setNewMemberEmail(e.target.value)}
                  className="finpal-input"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addMember())}
                />
                <Button type="button" onClick={addMember} size="icon">
                  <UserPlus className="w-4 h-4" />
                </Button>
              </div>
              
              {formData.members.length > 0 && (
                <div className="mt-3 space-y-2">
                  {formData.members.map((member, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                      <span className="text-sm">{member}</span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeMember(member)}
                      >
                        Remove
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex space-x-3 pt-4">
              <Button 
                type="button" 
                variant="outline" 
                className="flex-1"
                onClick={handleCloseCreateGroup}
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                className="flex-1 finpal-button-primary"
              >
                Create Group
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Split Bill Modal */}
      <Dialog open={isSplitBillOpen} onOpenChange={setIsSplitBillOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Split Bill - {selectedGroup?.name}</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="bill-amount">Bill Amount</Label>
              <div className="relative mt-1">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">₹</span>
                <Input
                  id="bill-amount"
                  type="number"
                  placeholder="0.00"
                  className="pl-8 finpal-input"
                  step="0.01"
                  min="0"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="bill-description">Description</Label>
              <Input
                id="bill-description"
                placeholder="What's this for?"
                className="finpal-input mt-1"
              />
            </div>

            <div>
              <Label>Split Among ({selectedGroup?.members?.length || 0} members)</Label>
              <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                <div className="flex -space-x-2 mb-2">
                  {selectedGroup?.memberAvatars?.map((avatar: string, index: number) => (
                    <Avatar key={index} className="w-8 h-8 border-2 border-white">
                      <AvatarImage src={avatar} />
                      <AvatarFallback>M{index + 1}</AvatarFallback>
                    </Avatar>
                  ))}
                </div>
                <p className="text-sm text-gray-600">
                  Each person pays: ₹0.00
                </p>
              </div>
            </div>

            <div className="flex space-x-3 pt-4">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setIsSplitBillOpen(false)}
              >
                Cancel
              </Button>
              <Button className="flex-1 finpal-button-primary">
                Split & Notify
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
