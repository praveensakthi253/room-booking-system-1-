"use client"

import { useState } from "react"
import { ParticlesBackground } from "@/components/particles-background"
import { PageTitle } from "@/components/page-title"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, HelpCircle, BookOpen, Calendar, Users, Settings, ArrowRight } from "lucide-react"
import Link from "next/link"

// FAQ data
const faqs = {
  booking: [
    {
      question: "How do I book a room?",
      answer:
        "To book a room, navigate to the 'Book a Room' page, browse available rooms, select your desired date and time, and click 'Book Now'. You'll need to be logged in to complete the booking.",
    },
    {
      question: "How far in advance can I book a room?",
      answer:
        "Students can book rooms up to 2 weeks in advance. Staff members can book rooms up to 4 weeks in advance.",
    },
    {
      question: "Can I book multiple time slots?",
      answer:
        "Yes, you can book multiple time slots, but there's a limit of 10 hours of bookings per week for students and 20 hours for staff.",
    },
    {
      question: "How do I cancel a booking?",
      answer:
        "To cancel a booking, go to 'My Bookings', find the booking you want to cancel, and click the 'Cancel' button. Cancellations must be made at least 2 hours before the booking start time.",
    },
  ],
  account: [
    {
      question: "How do I create an account?",
      answer:
        "Accounts are automatically created for all UOW students and staff. Simply log in with your UOW credentials.",
    },
    {
      question: "I forgot my password. What should I do?",
      answer:
        "If you forgot your password, click on the 'Forgot Password' link on the login page. You'll receive an email with instructions to reset your password.",
    },
    {
      question: "How do I update my profile information?",
      answer:
        "To update your profile information, log in to your account, click on your profile icon in the top right corner, and select 'Profile Settings'.",
    },
  ],
  technical: [
    {
      question: "The system says a room is unavailable, but it looks empty. Why?",
      answer:
        "Rooms may be reserved for classes, maintenance, or special events even if they appear empty. The system reflects all official bookings.",
    },
    {
      question: "I'm having trouble accessing the booking system. What should I do?",
      answer:
        "Try clearing your browser cache and cookies, or try a different browser. If the issue persists, contact our support team at support@uow.edu.au.",
    },
    {
      question: "Can I use the booking system on my mobile device?",
      answer: "Yes, our booking system is fully responsive and works on all devices including smartphones and tablets.",
    },
  ],
  policies: [
    {
      question: "What is the no-show policy?",
      answer:
        "If you fail to show up for your booking without cancelling, it will be marked as a no-show. Three no-shows within a month may result in temporary booking restrictions.",
    },
    {
      question: "Can I eat or drink in the study rooms?",
      answer:
        "Covered drinks are allowed in most study rooms. Food is generally not permitted except in designated areas. Please check the specific room policies before your booking.",
    },
    {
      question: "What are the noise level expectations?",
      answer:
        "Noise expectations vary by room type. Individual study rooms require quiet, while group study rooms allow conversation at a reasonable volume. Collaborative spaces may have higher noise levels.",
    },
  ],
}

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<
    { category: string; items: { question: string; answer: string }[] }[]
  >([])
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setSearchResults([])
      setHasSearched(false)
      return
    }

    const query = searchQuery.toLowerCase()
    const results: { category: string; items: { question: string; answer: string }[] }[] = []

    Object.entries(faqs).forEach(([category, items]) => {
      const matchedItems = items.filter(
        (item) => item.question.toLowerCase().includes(query) || item.answer.toLowerCase().includes(query),
      )

      if (matchedItems.length > 0) {
        results.push({
          category: category.charAt(0).toUpperCase() + category.slice(1),
          items: matchedItems,
        })
      }
    })

    setSearchResults(results)
    setHasSearched(true)
  }

  return (
    <div className="relative min-h-screen">
      <ParticlesBackground />

      <main className="relative pt-24 pb-16">
        <div className="container mx-auto px-4">
          <PageTitle title="Help & Support" description="Find answers to your questions and get support" />

          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search for help..."
                className="pl-10 bg-[#0d2240] border-white/10 text-white"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" />
              <Button
                className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700"
                onClick={handleSearch}
              >
                Search
              </Button>
            </div>
          </div>

          {hasSearched ? (
            <div className="mb-12">
              <h2 className="text-white text-2xl font-semibold mb-6">Search Results</h2>

              {searchResults.length > 0 ? (
                <div className="space-y-6">
                  {searchResults.map((result, index) => (
                    <div key={index}>
                      <h3 className="text-white text-xl font-medium mb-4">{result.category} FAQs</h3>
                      <Accordion type="single" collapsible className="space-y-4">
                        {result.items.map((item, itemIndex) => (
                          <AccordionItem
                            key={itemIndex}
                            value={`${result.category}-${itemIndex}`}
                            className="bg-[#0d2240]/70 border border-white/10 rounded-lg overflow-hidden"
                          >
                            <AccordionTrigger className="px-6 py-4 text-white hover:no-underline hover:bg-[#0a1629]/30">
                              {item.question}
                            </AccordionTrigger>
                            <AccordionContent className="px-6 pb-4 pt-2 text-white/80">{item.answer}</AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-white/5 rounded-lg border border-white/10">
                  <HelpCircle className="h-12 w-12 text-white/50 mx-auto mb-4" />
                  <h3 className="text-white text-xl font-semibold mb-2">No results found</h3>
                  <p className="text-white/70 mb-6">
                    We couldn't find any matches for "{searchQuery}". Try different keywords or browse the categories
                    below.
                  </p>
                </div>
              )}

              <div className="mt-8 text-center">
                <Button
                  variant="outline"
                  className="border-white/10 text-white hover:bg-white/10"
                  onClick={() => {
                    setSearchQuery("")
                    setHasSearched(false)
                  }}
                >
                  Back to Help Center
                </Button>
              </div>
            </div>
          ) : (
            <>
              <Tabs defaultValue="faqs" className="w-full mb-12">
                <TabsList className="bg-[#0d2240] w-full max-w-md mx-auto mb-8">
                  <TabsTrigger value="faqs" className="flex-1 data-[state=active]:bg-blue-600">
                    FAQs
                  </TabsTrigger>
                  <TabsTrigger value="guides" className="flex-1 data-[state=active]:bg-blue-600">
                    Guides
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="faqs">
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-white text-xl font-medium mb-4">Booking FAQs</h3>
                      <Accordion type="single" collapsible className="space-y-4">
                        {faqs.booking.map((faq, index) => (
                          <AccordionItem
                            key={index}
                            value={`booking-${index}`}
                            className="bg-[#0d2240]/70 border border-white/10 rounded-lg overflow-hidden"
                          >
                            <AccordionTrigger className="px-6 py-4 text-white hover:no-underline hover:bg-[#0a1629]/30">
                              {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="px-6 pb-4 pt-2 text-white/80">{faq.answer}</AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>

                    <div>
                      <h3 className="text-white text-xl font-medium mb-4">Account FAQs</h3>
                      <Accordion type="single" collapsible className="space-y-4">
                        {faqs.account.map((faq, index) => (
                          <AccordionItem
                            key={index}
                            value={`account-${index}`}
                            className="bg-[#0d2240]/70 border border-white/10 rounded-lg overflow-hidden"
                          >
                            <AccordionTrigger className="px-6 py-4 text-white hover:no-underline hover:bg-[#0a1629]/30">
                              {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="px-6 pb-4 pt-2 text-white/80">{faq.answer}</AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>

                    <div>
                      <h3 className="text-white text-xl font-medium mb-4">Technical FAQs</h3>
                      <Accordion type="single" collapsible className="space-y-4">
                        {faqs.technical.map((faq, index) => (
                          <AccordionItem
                            key={index}
                            value={`technical-${index}`}
                            className="bg-[#0d2240]/70 border border-white/10 rounded-lg overflow-hidden"
                          >
                            <AccordionTrigger className="px-6 py-4 text-white hover:no-underline hover:bg-[#0a1629]/30">
                              {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="px-6 pb-4 pt-2 text-white/80">{faq.answer}</AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>

                    <div>
                      <h3 className="text-white text-xl font-medium mb-4">Policies FAQs</h3>
                      <Accordion type="single" collapsible className="space-y-4">
                        {faqs.policies.map((faq, index) => (
                          <AccordionItem
                            key={index}
                            value={`policies-${index}`}
                            className="bg-[#0d2240]/70 border border-white/10 rounded-lg overflow-hidden"
                          >
                            <AccordionTrigger className="px-6 py-4 text-white hover:no-underline hover:bg-[#0a1629]/30">
                              {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="px-6 pb-4 pt-2 text-white/80">{faq.answer}</AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="guides">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Card className="bg-[#0d2240]/70 border-white/10 text-white hover:bg-[#0d2240] transition-colors">
                      <CardHeader className="flex flex-row items-center gap-4">
                        <div className="bg-blue-900/50 p-3 rounded-full">
                          <BookOpen className="h-6 w-6 text-blue-400" />
                        </div>
                        <div>
                          <CardTitle>Getting Started Guide</CardTitle>
                          <CardDescription className="text-white/70">
                            Learn the basics of the booking system
                          </CardDescription>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-white/80 mb-4">
                          A comprehensive guide to help you get started with the UOW Room Booking System.
                        </p>
                        <Button
                          variant="outline"
                          className="w-full border-white/10 text-white hover:bg-white/10"
                          asChild
                        >
                          <Link href="#">
                            View Guide <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="bg-[#0d2240]/70 border-white/10 text-white hover:bg-[#0d2240] transition-colors">
                      <CardHeader className="flex flex-row items-center gap-4">
                        <div className="bg-blue-900/50 p-3 rounded-full">
                          <Calendar className="h-6 w-6 text-blue-400" />
                        </div>
                        <div>
                          <CardTitle>Booking Tutorial</CardTitle>
                          <CardDescription className="text-white/70">Step-by-step booking instructions</CardDescription>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-white/80 mb-4">
                          Learn how to search for rooms, check availability, and complete the booking process.
                        </p>
                        <Button
                          variant="outline"
                          className="w-full border-white/10 text-white hover:bg-white/10"
                          asChild
                        >
                          <Link href="#">
                            View Guide <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="bg-[#0d2240]/70 border-white/10 text-white hover:bg-[#0d2240] transition-colors">
                      <CardHeader className="flex flex-row items-center gap-4">
                        <div className="bg-blue-900/50 p-3 rounded-full">
                          <Users className="h-6 w-6 text-blue-400" />
                        </div>
                        <div>
                          <CardTitle>Group Booking Guide</CardTitle>
                          <CardDescription className="text-white/70">How to book spaces for groups</CardDescription>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-white/80 mb-4">
                          Tips and instructions for booking rooms for group study sessions and collaborative work.
                        </p>
                        <Button
                          variant="outline"
                          className="w-full border-white/10 text-white hover:bg-white/10"
                          asChild
                        >
                          <Link href="#">
                            View Guide <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="bg-[#0d2240]/70 border-white/10 text-white hover:bg-[#0d2240] transition-colors">
                      <CardHeader className="flex flex-row items-center gap-4">
                        <div className="bg-blue-900/50 p-3 rounded-full">
                          <Settings className="h-6 w-6 text-blue-400" />
                        </div>
                        <div>
                          <CardTitle>Account Management</CardTitle>
                          <CardDescription className="text-white/70">Managing your user profile</CardDescription>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-white/80 mb-4">
                          Learn how to update your profile, manage notifications, and customize your account settings.
                        </p>
                        <Button
                          variant="outline"
                          className="w-full border-white/10 text-white hover:bg-white/10"
                          asChild
                        >
                          <Link href="#">
                            View Guide <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>

              <div className="bg-[#0d2240]/70 border border-white/10 rounded-lg p-8 text-center">
                <h3 className="text-white text-xl font-semibold mb-2">Still need help?</h3>
                <p className="text-white/70 mb-6">
                  If you couldn't find what you're looking for, our support team is here to help.
                </p>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
                  <Link href="/contact">Contact Support</Link>
                </Button>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}
