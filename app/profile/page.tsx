"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { ParticlesBackground } from "@/components/particles-background"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/contexts/auth-context"
import { useToast } from "@/hooks/use-toast"
import { User, Mail, Building, GraduationCap, Shield, Save, Key, X, Camera, Upload, Check } from "lucide-react"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export default function ProfilePage() {
  const { user, updateProfilePicture } = useAuth()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false)
  const [previewImage, setPreviewImage] = useState<string | null>(null)
  const [uploadSuccess, setUploadSuccess] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [animateAvatar, setAnimateAvatar] = useState(false)

  const [profileData, setProfileData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    department: user?.department || "",
    bio: "",
    phone: "",
  })

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  })

  // Animation for page load
  const [isPageLoaded, setIsPageLoaded] = useState(false)

  useEffect(() => {
    setIsPageLoaded(true)
  }, [])

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setProfileData((prev) => ({ ...prev, [name]: value }))
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setPasswordData((prev) => ({ ...prev, [name]: value }))
  }

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Profile Updated",
        description: "Your profile information has been updated successfully.",
      })
      setIsLoading(false)
    }, 1000)
  }

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast({
        title: "Password Mismatch",
        description: "New password and confirmation do not match.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Password Updated",
        description: "Your password has been changed successfully.",
      })
      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      })
      setIsLoading(false)
    }, 1000)
  }

  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast({
        title: "Invalid File Type",
        description: "Please select an image file (JPEG, PNG, etc.)",
        variant: "destructive",
      })
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File Too Large",
        description: "Please select an image smaller than 5MB",
        variant: "destructive",
      })
      return
    }

    // Create a preview URL
    const reader = new FileReader()
    reader.onload = (event) => {
      if (event.target?.result) {
        setPreviewImage(event.target.result as string)
        setUploadDialogOpen(true)
      }
    }
    reader.readAsDataURL(file)
  }

  // Trigger file input click
  const triggerFileInput = () => {
    fileInputRef.current?.click()
  }

  // Save the profile picture
  const saveProfilePicture = () => {
    if (!previewImage) return

    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      updateProfilePicture(previewImage)
      setUploadSuccess(true)

      // Reset after showing success animation
      setTimeout(() => {
        setUploadDialogOpen(false)
        setPreviewImage(null)
        setUploadSuccess(false)
        setIsLoading(false)

        // Trigger avatar animation
        setAnimateAvatar(true)
        setTimeout(() => setAnimateAvatar(false), 1000)
      }, 1500)
    }, 1000)
  }

  // Cancel the upload
  const cancelUpload = () => {
    setUploadDialogOpen(false)
    setPreviewImage(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <AuthGuard>
      <div className="relative min-h-screen">
        <ParticlesBackground />

        <main className={`relative pt-24 pb-16 ${isPageLoaded ? "animate-fade-in" : "opacity-0"}`}>
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-3xl font-bold text-white mb-8 animate-slide-in-top">Profile Settings</h1>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Sidebar */}
                <div className="animate-slide-in-left delay-100">
                  <Card className="bg-[#0d2240]/70 border-white/10 text-white sticky top-24 hover-lift">
                    <CardContent className="p-4">
                      <div className="flex flex-col items-center py-6">
                        <div className={`relative group ${animateAvatar ? "animate-pulse-effect" : ""}`}>
                          <Avatar className="h-24 w-24 border-2 border-white/20 transition-all duration-300 group-hover:border-blue-400">
                            {user?.profilePicture ? (
                              <AvatarImage src={user.profilePicture || "/placeholder.svg"} alt={user?.name || "User"} />
                            ) : (
                              <AvatarFallback className="bg-blue-900/50 text-white text-3xl">
                                {user?.name?.charAt(0) || "U"}
                              </AvatarFallback>
                            )}
                          </Avatar>

                          <button
                            onClick={triggerFileInput}
                            className="absolute bottom-0 right-0 h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center border-2 border-[#0d2240] text-white hover:bg-blue-700 transition-all duration-300 transform hover:scale-110 hover:rotate-12"
                            title="Change profile picture"
                          >
                            <Camera className="h-4 w-4" />
                          </button>

                          <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            accept="image/*"
                            onChange={handleFileChange}
                          />
                        </div>

                        <h3 className="text-lg font-semibold mt-4">{user?.name}</h3>
                        <p className="text-white/70 text-sm">{user?.email}</p>
                        <div className="flex items-center mt-2 text-xs text-white/50">
                          {user?.role === "staff" ? (
                            <Shield className="h-3 w-3 mr-1" />
                          ) : (
                            <GraduationCap className="h-3 w-3 mr-1" />
                          )}
                          <span>{user?.role === "staff" ? "Staff" : "Student"}</span>
                        </div>
                      </div>

                      <div className="space-y-1 mt-4 border-t border-white/10 pt-4">
                        <p className="text-xs text-white/70 flex justify-between">
                          <span>ID:</span>
                          <span className="font-medium">
                            {user?.role === "staff" ? user?.staffId : user?.studentId}
                          </span>
                        </p>
                        <p className="text-xs text-white/70 flex justify-between">
                          <span>Department:</span>
                          <span className="font-medium">{user?.department}</span>
                        </p>
                        <p className="text-xs text-white/70 flex justify-between">
                          <span>Account Type:</span>
                          <span className="font-medium capitalize">{user?.role}</span>
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Main Content - Tabs */}
                <div className="md:col-span-3 animate-slide-in-right delay-200">
                  <Tabs defaultValue="general" className="w-full">
                    <TabsList className="bg-[#0d2240] w-full mb-6">
                      <TabsTrigger
                        value="general"
                        className="flex-1 data-[state=active]:bg-blue-600 transition-all duration-300"
                      >
                        General
                      </TabsTrigger>
                      <TabsTrigger
                        value="security"
                        className="flex-1 data-[state=active]:bg-blue-600 transition-all duration-300"
                      >
                        Security
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="general" className="animate-fade-in">
                      <Card className="bg-[#0d2240]/70 border-white/10 text-white hover-lift">
                        <CardHeader>
                          <CardTitle>Profile Information</CardTitle>
                          <CardDescription className="text-white/70">Update your personal information</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <form onSubmit={handleProfileSubmit} className="space-y-6">
                            <div className="space-y-4">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label htmlFor="name" className="text-white">
                                    Full Name
                                  </Label>
                                  <div className="relative">
                                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 h-4 w-4" />
                                    <Input
                                      id="name"
                                      name="name"
                                      className="pl-10 bg-[#0a1629] border-white/10 text-white transition-all duration-300 focus:border-blue-400 hover:border-white/30"
                                      value={profileData.name}
                                      onChange={handleProfileChange}
                                    />
                                  </div>
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="email" className="text-white">
                                    Email Address
                                  </Label>
                                  <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 h-4 w-4" />
                                    <Input
                                      id="email"
                                      name="email"
                                      type="email"
                                      className="pl-10 bg-[#0a1629] border-white/10 text-white"
                                      value={profileData.email}
                                      onChange={handleProfileChange}
                                      disabled
                                    />
                                  </div>
                                  <p className="text-xs text-white/50">Email cannot be changed</p>
                                </div>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label htmlFor="department" className="text-white">
                                    Department
                                  </Label>
                                  <div className="relative">
                                    <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 h-4 w-4" />
                                    <Input
                                      id="department"
                                      name="department"
                                      className="pl-10 bg-[#0a1629] border-white/10 text-white transition-all duration-300 focus:border-blue-400 hover:border-white/30"
                                      value={profileData.department}
                                      onChange={handleProfileChange}
                                    />
                                  </div>
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="phone" className="text-white">
                                    Phone Number
                                  </Label>
                                  <Input
                                    id="phone"
                                    name="phone"
                                    className="bg-[#0a1629] border-white/10 text-white transition-all duration-300 focus:border-blue-400 hover:border-white/30"
                                    value={profileData.phone}
                                    onChange={handleProfileChange}
                                    placeholder="Optional"
                                  />
                                </div>
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor="bio" className="text-white">
                                  Bio
                                </Label>
                                <Input
                                  id="bio"
                                  name="bio"
                                  className="bg-[#0a1629] border-white/10 text-white transition-all duration-300 focus:border-blue-400 hover:border-white/30"
                                  value={profileData.bio}
                                  onChange={handleProfileChange}
                                  placeholder="Tell us about yourself (optional)"
                                />
                              </div>
                            </div>

                            <Button
                              type="submit"
                              className="bg-blue-600 hover:bg-blue-700 text-white transition-all duration-300 transform hover:translate-y-[-2px] hover:shadow-lg"
                              disabled={isLoading}
                            >
                              {isLoading ? (
                                <>
                                  <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
                                  Saving...
                                </>
                              ) : (
                                <>
                                  <Save className="mr-2 h-4 w-4" /> Save Changes
                                </>
                              )}
                            </Button>
                          </form>
                        </CardContent>
                      </Card>
                    </TabsContent>

                    <TabsContent value="security" className="animate-fade-in">
                      <Card className="bg-[#0d2240]/70 border-white/10 text-white hover-lift">
                        <CardHeader>
                          <CardTitle>Change Password</CardTitle>
                          <CardDescription className="text-white/70">
                            Update your password to keep your account secure
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <form onSubmit={handlePasswordSubmit} className="space-y-6">
                            <div className="space-y-4">
                              <div className="space-y-2">
                                <Label htmlFor="currentPassword" className="text-white">
                                  Current Password
                                </Label>
                                <div className="relative">
                                  <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 h-4 w-4" />
                                  <Input
                                    id="currentPassword"
                                    name="currentPassword"
                                    type="password"
                                    className="pl-10 bg-[#0a1629] border-white/10 text-white transition-all duration-300 focus:border-blue-400 hover:border-white/30"
                                    value={passwordData.currentPassword}
                                    onChange={handlePasswordChange}
                                    required
                                  />
                                </div>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label htmlFor="newPassword" className="text-white">
                                    New Password
                                  </Label>
                                  <Input
                                    id="newPassword"
                                    name="newPassword"
                                    type="password"
                                    className="bg-[#0a1629] border-white/10 text-white transition-all duration-300 focus:border-blue-400 hover:border-white/30"
                                    value={passwordData.newPassword}
                                    onChange={handlePasswordChange}
                                    required
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="confirmPassword" className="text-white">
                                    Confirm New Password
                                  </Label>
                                  <Input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type="password"
                                    className="bg-[#0a1629] border-white/10 text-white transition-all duration-300 focus:border-blue-400 hover:border-white/30"
                                    value={passwordData.confirmPassword}
                                    onChange={handlePasswordChange}
                                    required
                                  />
                                </div>
                              </div>
                            </div>

                            <Button
                              type="submit"
                              className="bg-blue-600 hover:bg-blue-700 text-white transition-all duration-300 transform hover:translate-y-[-2px] hover:shadow-lg"
                              disabled={isLoading}
                            >
                              {isLoading ? (
                                <>
                                  <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
                                  Updating...
                                </>
                              ) : (
                                <>
                                  <Key className="mr-2 h-4 w-4" /> Update Password
                                </>
                              )}
                            </Button>
                          </form>
                        </CardContent>
                        <CardFooter className="border-t border-white/10 mt-4 flex flex-col items-start">
                          <h4 className="text-sm font-medium mb-2">Password Requirements:</h4>
                          <ul className="text-xs text-white/70 space-y-1 list-disc pl-4">
                            <li>Minimum 8 characters long</li>
                            <li>Include at least one uppercase letter</li>
                            <li>Include at least one number</li>
                            <li>Include at least one special character</li>
                          </ul>
                        </CardFooter>
                      </Card>
                    </TabsContent>
                  </Tabs>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Profile Picture Upload Dialog */}
      <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
        <DialogContent className="bg-[#0d2240] border-white/10 text-white sm:max-w-md animate-slide-in-bottom">
          <DialogHeader>
            <DialogTitle>Update Profile Picture</DialogTitle>
            <DialogDescription className="text-white/70">
              Preview and confirm your new profile picture
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col items-center py-4">
            {previewImage && (
              <div className={`relative ${uploadSuccess ? "animate-pulse-effect" : ""}`}>
                {uploadSuccess ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-green-500/20 rounded-full z-10 animate-fade-in">
                    <Check className="h-12 w-12 text-green-400 animate-bounce-effect" />
                  </div>
                ) : null}
                <Avatar className="h-32 w-32 border-2 border-white/20">
                  <AvatarImage src={previewImage || "/placeholder.svg"} alt="Preview" />
                </Avatar>
              </div>
            )}

            {!uploadSuccess && (
              <div className="flex items-center justify-center mt-6 mb-2">
                <div className="w-full bg-[#0a1629] h-1 rounded-full">
                  <div
                    className="bg-blue-600 h-1 rounded-full animate-shimmer"
                    style={{ width: isLoading ? "100%" : "0%", transition: "width 1s ease-in-out" }}
                  ></div>
                </div>
              </div>
            )}

            <p className="text-sm text-white/70 mt-4">
              {uploadSuccess
                ? "Profile picture updated successfully!"
                : "This image will be used for your profile across the entire platform."}
            </p>
          </div>

          <DialogFooter className="flex flex-col sm:flex-row gap-2">
            {!uploadSuccess && (
              <>
                <Button
                  variant="outline"
                  className="border-white/10 text-white hover:bg-white/10 transition-all duration-300"
                  onClick={cancelUpload}
                  disabled={isLoading}
                >
                  <X className="mr-2 h-4 w-4" /> Cancel
                </Button>
                <Button
                  className="bg-blue-600 hover:bg-blue-700 text-white transition-all duration-300 transform hover:translate-y-[-2px]"
                  onClick={saveProfilePicture}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload className="mr-2 h-4 w-4" /> Save Picture
                    </>
                  )}
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AuthGuard>
  )
}
