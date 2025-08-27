"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Plus, Edit, Trash2, RefreshCw, Users, Shield, Eye, EyeOff, Search } from "lucide-react"

interface AdminUser {
  id: string
  username: string
  email: string
  employee_name: string
  permissions: {
    shipments: boolean
    users: boolean
    settings: boolean
  }
  created_at: string
  updated_at: string
}

export function UserManagement() {
  const [users, setUsers] = useState<AdminUser[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<AdminUser | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)

  // Form state
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    employee_name: "",
    permissions: {
      shipments: true,
      users: false,
      settings: false,
    },
  })

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const supabase = createClient()
      const { data, error: fetchError } = await supabase
        .from("admin_users")
        .select("*")
        .order("created_at", { ascending: false })

      if (fetchError) throw fetchError

      setUsers(data || [])
    } catch (err) {
      setError("حدث خطأ في تحميل المستخدمين")
    } finally {
      setIsLoading(false)
    }
  }

  const resetForm = () => {
    setFormData({
      username: "",
      email: "",
      password: "",
      employee_name: "",
      permissions: {
        shipments: true,
        users: false,
        settings: false,
      },
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    try {
      const supabase = createClient()

      if (editingUser) {
        // Update existing user
        const { error: updateError } = await supabase
          .from("admin_users")
          .update({
            username: formData.username,
            email: formData.email,
            employee_name: formData.employee_name,
            permissions: formData.permissions,
          })
          .eq("id", editingUser.id)

        if (updateError) throw updateError

        // If password is provided, update it in auth.users
        if (formData.password) {
          const { error: passwordError } = await supabase.auth.admin.updateUserById(editingUser.id, {
            password: formData.password,
          })
          if (passwordError) {
            console.warn("Could not update password:", passwordError.message)
          }
        }

        setSuccess("تم تحديث المستخدم بنجاح")
      } else {
        // Create new user
        // First create auth user
        const { data: authData, error: authError } = await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
          options: {
            data: {
              username: formData.username,
              employee_name: formData.employee_name,
            },
          },
        })

        if (authError) throw authError

        if (authData.user) {
          // Create admin user profile
          const { error: profileError } = await supabase.from("admin_users").insert({
            id: authData.user.id,
            username: formData.username,
            email: formData.email,
            employee_name: formData.employee_name,
            permissions: formData.permissions,
          })

          if (profileError) throw profileError
        }

        setSuccess("تم إضافة المستخدم بنجاح")
      }

      // Reset form and close dialog
      resetForm()
      setIsAddDialogOpen(false)
      setEditingUser(null)
      fetchUsers()
    } catch (err: any) {
      setError(err.message || "حدث خطأ في حفظ البيانات")
    }
  }

  const handleEdit = (user: AdminUser) => {
    setEditingUser(user)
    setFormData({
      username: user.username,
      email: user.email,
      password: "", // Don't pre-fill password for security
      employee_name: user.employee_name,
      permissions: user.permissions,
    })
    setIsAddDialogOpen(true)
  }

  const handleDelete = async (userId: string, username: string) => {
    if (!confirm(`هل أنت متأكد من حذف المستخدم "${username}"؟`)) return

    try {
      const supabase = createClient()

      // Delete from admin_users (auth.users will be deleted automatically due to cascade)
      const { error } = await supabase.from("admin_users").delete().eq("id", userId)

      if (error) throw error

      setSuccess("تم حذف المستخدم بنجاح")
      fetchUsers()
    } catch (err) {
      setError("حدث خطأ في حذف المستخدم")
    }
  }

  const filteredUsers = users.filter(
    (user) =>
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.employee_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getPermissionBadges = (permissions: AdminUser["permissions"]) => {
    const badges = []
    if (permissions.shipments) badges.push({ label: "الشحنات", color: "bg-blue-500" })
    if (permissions.users) badges.push({ label: "المستخدمين", color: "bg-green-500" })
    if (permissions.settings) badges.push({ label: "الإعدادات", color: "bg-purple-500" })
    return badges
  }

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">إدارة المستخدمين</h2>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={() => {
                resetForm()
                setEditingUser(null)
              }}
            >
              <Plus className="h-4 w-4 ml-2" />
              إضافة مستخدم جديد
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl" dir="rtl">
            <DialogHeader>
              <DialogTitle>{editingUser ? "تعديل المستخدم" : "إضافة مستخدم جديد"}</DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="username">اسم المستخدم</Label>
                  <Input
                    id="username"
                    value={formData.username}
                    onChange={(e) => setFormData((prev) => ({ ...prev, username: e.target.value }))}
                    placeholder="اسم المستخدم"
                    required
                    dir="ltr"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">البريد الإلكتروني</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="example@email.com"
                    required
                    dir="ltr"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="employee_name">اسم الموظف</Label>
                  <Input
                    id="employee_name"
                    value={formData.employee_name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, employee_name: e.target.value }))}
                    placeholder="الاسم الكامل للموظف"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">كلمة المرور {editingUser && "(اتركها فارغة إذا لم تريد تغييرها)"}</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
                      placeholder="كلمة المرور"
                      required={!editingUser}
                      className="pr-10"
                      dir="ltr"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute left-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Eye className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Permissions */}
              <div className="space-y-4">
                <Label className="text-base font-semibold">الصلاحيات</Label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <Label htmlFor="perm-shipments" className="font-medium">
                        إدارة الشحنات
                      </Label>
                      <p className="text-sm text-muted-foreground">إضافة وتعديل وحذف الشحنات</p>
                    </div>
                    <Switch
                      id="perm-shipments"
                      checked={formData.permissions.shipments}
                      onCheckedChange={(checked) =>
                        setFormData((prev) => ({
                          ...prev,
                          permissions: { ...prev.permissions, shipments: checked },
                        }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <Label htmlFor="perm-users" className="font-medium">
                        إدارة المستخدمين
                      </Label>
                      <p className="text-sm text-muted-foreground">إضافة وتعديل وحذف المستخدمين</p>
                    </div>
                    <Switch
                      id="perm-users"
                      checked={formData.permissions.users}
                      onCheckedChange={(checked) =>
                        setFormData((prev) => ({
                          ...prev,
                          permissions: { ...prev.permissions, users: checked },
                        }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <Label htmlFor="perm-settings" className="font-medium">
                        إعدادات النظام
                      </Label>
                      <p className="text-sm text-muted-foreground">تعديل إعدادات الموقع والنظام</p>
                    </div>
                    <Switch
                      id="perm-settings"
                      checked={formData.permissions.settings}
                      onCheckedChange={(checked) =>
                        setFormData((prev) => ({
                          ...prev,
                          permissions: { ...prev.permissions, settings: checked },
                        }))
                      }
                    />
                  </div>
                </div>
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {success && (
                <Alert>
                  <AlertDescription>{success}</AlertDescription>
                </Alert>
              )}

              <div className="flex gap-2 justify-end">
                <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  إلغاء
                </Button>
                <Button type="submit">{editingUser ? "تحديث المستخدم" : "إضافة المستخدم"}</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Actions */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="البحث باسم المستخدم أو الموظف أو الإيميل..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pr-10"
          />
        </div>
        <Button variant="outline" onClick={fetchUsers}>
          <RefreshCw className="h-4 w-4 ml-2" />
          تحديث
        </Button>
      </div>

      {/* Users List */}
      <div className="grid gap-4">
        {filteredUsers.length === 0 ? (
          <Card>
            <CardContent className="text-center py-8">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                {searchTerm ? "لا توجد مستخدمين يطابقون البحث" : "لا توجد مستخدمين حتى الآن"}
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredUsers.map((user) => {
            const permissionBadges = getPermissionBadges(user.permissions)
            return (
              <Card key={user.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <Shield className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{user.employee_name}</h3>
                        <p className="text-sm text-muted-foreground">@{user.username}</p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(user)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(user.id, user.username)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium mb-2">الصلاحيات:</p>
                      <div className="flex flex-wrap gap-2">
                        {permissionBadges.length > 0 ? (
                          permissionBadges.map((badge, index) => (
                            <Badge key={index} className={`${badge.color} text-white`}>
                              {badge.label}
                            </Badge>
                          ))
                        ) : (
                          <Badge variant="outline">لا توجد صلاحيات</Badge>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="font-medium">تاريخ الإنشاء:</p>
                        <p className="text-muted-foreground">{new Date(user.created_at).toLocaleDateString("ar-SA")}</p>
                      </div>
                      <div>
                        <p className="font-medium">آخر تحديث:</p>
                        <p className="text-muted-foreground">{new Date(user.updated_at).toLocaleDateString("ar-SA")}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })
        )}
      </div>

      {/* Summary Stats */}
      <Card>
        <CardHeader>
          <CardTitle>إحصائيات المستخدمين</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{users.length}</div>
              <p className="text-sm text-muted-foreground">إجمالي المستخدمين</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-500">
                {users.filter((u) => u.permissions.shipments).length}
              </div>
              <p className="text-sm text-muted-foreground">مدراء الشحنات</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-500">{users.filter((u) => u.permissions.users).length}</div>
              <p className="text-sm text-muted-foreground">مدراء المستخدمين</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-500">
                {users.filter((u) => u.permissions.settings).length}
              </div>
              <p className="text-sm text-muted-foreground">مدراء الإعدادات</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
