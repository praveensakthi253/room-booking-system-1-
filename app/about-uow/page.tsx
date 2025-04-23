"use client"

import Image from "next/image"
import { ParticlesBackground } from "@/components/particles-background"
import { PageTitle } from "@/components/page-title"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Building, Users, GraduationCap, Globe, Award, BookOpen } from "lucide-react"

export default function AboutUOWPage() {
  return (
    <div className="relative min-h-screen">
      <ParticlesBackground />

      <main className="relative pt-24 pb-16">
        <div className="container mx-auto px-4">
          <PageTitle title="About UOW" description="Learn about the University of Wollongong" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">University of Wollongong</h2>
              <div className="space-y-4 text-white/80">
                <p>
                  The University of Wollongong (UOW) is a public research university located in the coastal city of
                  Wollongong, New South Wales, Australia. It was established in 1951 as a division of the New South
                  Wales University of Technology (now known as UNSW Sydney).
                </p>
                <p>
                  UOW has grown into a multi-campus institution with a global reputation for academic excellence and
                  innovative research. The university is known for its strong focus on student experience, research
                  outcomes, and engagement with industry and community.
                </p>
                <p>
                  With over 36,000 students across multiple campuses, UOW offers a diverse range of undergraduate and
                  postgraduate programs across various disciplines including engineering, science, business, law, arts,
                  and more.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                  <div className="flex items-center gap-3 mb-2">
                    <GraduationCap className="h-5 w-5 text-blue-400" />
                    <h3 className="font-semibold text-white">36,000+</h3>
                  </div>
                  <p className="text-white/70 text-sm">Students enrolled globally</p>
                </div>
                <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                  <div className="flex items-center gap-3 mb-2">
                    <Globe className="h-5 w-5 text-blue-400" />
                    <h3 className="font-semibold text-white">9</h3>
                  </div>
                  <p className="text-white/70 text-sm">Campuses worldwide</p>
                </div>
                <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                  <div className="flex items-center gap-3 mb-2">
                    <BookOpen className="h-5 w-5 text-blue-400" />
                    <h3 className="font-semibold text-white">300+</h3>
                  </div>
                  <p className="text-white/70 text-sm">Degree programs</p>
                </div>
                <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                  <div className="flex items-center gap-3 mb-2">
                    <Award className="h-5 w-5 text-blue-400" />
                    <h3 className="font-semibold text-white">Top 1%</h3>
                  </div>
                  <p className="text-white/70 text-sm">Of universities worldwide</p>
                </div>
              </div>
            </div>

            <div className="relative h-[400px] rounded-lg overflow-hidden">
              <Image src="/images/uow-campus.jpg" alt="University of Wollongong Campus" fill className="object-cover" />
            </div>
          </div>

          <Tabs defaultValue="campus" className="w-full">
            <TabsList className="bg-[#0d2240] w-full max-w-md mx-auto mb-8">
              <TabsTrigger value="campus" className="flex-1 data-[state=active]:bg-blue-600">
                <Building className="h-4 w-4 mr-2" />
                Campus
              </TabsTrigger>
              <TabsTrigger value="faculties" className="flex-1 data-[state=active]:bg-blue-600">
                <BookOpen className="h-4 w-4 mr-2" />
                Faculties
              </TabsTrigger>
              <TabsTrigger value="history" className="flex-1 data-[state=active]:bg-blue-600">
                <Users className="h-4 w-4 mr-2" />
                History
              </TabsTrigger>
            </TabsList>

            <TabsContent value="campus">
              <Card className="bg-[#0d2240]/70 border-white/10 text-white">
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-xl font-semibold mb-4">Main Campus</h3>
                      <p className="text-white/80 mb-4">
                        The main Wollongong campus is set on 82 hectares at the foothills of Mount Keira, offering a
                        unique blend of academic, recreational, and natural spaces. The campus features:
                      </p>
                      <ul className="space-y-2 text-white/80 list-disc pl-5">
                        <li>Modern teaching facilities and lecture theaters</li>
                        <li>State-of-the-art research laboratories</li>
                        <li>Award-winning library with extensive collections</li>
                        <li>UniActive fitness center and Olympic-sized swimming pool</li>
                        <li>On-campus accommodation for over 2,000 students</li>
                        <li>Extensive gardens and natural bushland</li>
                      </ul>
                    </div>
                    <div className="space-y-4">
                      <div className="relative h-48 rounded-lg overflow-hidden">
                        <Image src="/images/uow-library.jpg" alt="UOW Library" fill className="object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                          <p className="text-white font-medium p-4">UOW Library</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="relative h-32 rounded-lg overflow-hidden">
                          <Image src="/images/room-1.jpg" alt="Study Spaces" fill className="object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                            <p className="text-white font-medium p-2 text-sm">Study Spaces</p>
                          </div>
                        </div>
                        <div className="relative h-32 rounded-lg overflow-hidden">
                          <Image src="/images/room-2.jpg" alt="Collaboration Areas" fill className="object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                            <p className="text-white font-medium p-2 text-sm">Collaboration Areas</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="faculties">
              <Card className="bg-[#0d2240]/70 border-white/10 text-white">
                <CardContent className="pt-6">
                  <h3 className="text-xl font-semibold mb-6">Academic Faculties</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="bg-white/5 p-5 rounded-lg border border-white/10">
                      <h4 className="font-semibold mb-2">Faculty of Business and Law</h4>
                      <p className="text-white/70 text-sm mb-3">
                        Offers programs in business, management, economics, accounting, finance, and law.
                      </p>
                      <div className="text-white/70 text-sm">
                        <p>Schools:</p>
                        <ul className="list-disc pl-5 mt-1">
                          <li>School of Business</li>
                          <li>School of Law</li>
                          <li>Sydney Business School</li>
                        </ul>
                      </div>
                    </div>
                    <div className="bg-white/5 p-5 rounded-lg border border-white/10">
                      <h4 className="font-semibold mb-2">Faculty of Engineering and Information Sciences</h4>
                      <p className="text-white/70 text-sm mb-3">
                        Focuses on engineering, computing, mathematics, and physics.
                      </p>
                      <div className="text-white/70 text-sm">
                        <p>Schools:</p>
                        <ul className="list-disc pl-5 mt-1">
                          <li>School of Computing and Information Technology</li>
                          <li>School of Civil, Mining and Environmental Engineering</li>
                          <li>School of Electrical, Computer and Telecommunications Engineering</li>
                        </ul>
                      </div>
                    </div>
                    <div className="bg-white/5 p-5 rounded-lg border border-white/10">
                      <h4 className="font-semibold mb-2">Faculty of Science, Medicine and Health</h4>
                      <p className="text-white/70 text-sm mb-3">
                        Covers biological sciences, chemistry, medicine, nursing, and health sciences.
                      </p>
                      <div className="text-white/70 text-sm">
                        <p>Schools:</p>
                        <ul className="list-disc pl-5 mt-1">
                          <li>School of Medicine</li>
                          <li>School of Biological Sciences</li>
                          <li>School of Chemistry and Molecular Bioscience</li>
                        </ul>
                      </div>
                    </div>
                    <div className="bg-white/5 p-5 rounded-lg border border-white/10">
                      <h4 className="font-semibold mb-2">Faculty of the Arts, Social Sciences and Humanities</h4>
                      <p className="text-white/70 text-sm mb-3">
                        Offers programs in arts, humanities, social sciences, education, and creative arts.
                      </p>
                      <div className="text-white/70 text-sm">
                        <p>Schools:</p>
                        <ul className="list-disc pl-5 mt-1">
                          <li>School of the Arts, English and Media</li>
                          <li>School of Education</li>
                          <li>School of Humanities and Social Inquiry</li>
                        </ul>
                      </div>
                    </div>
                    <div className="bg-white/5 p-5 rounded-lg border border-white/10">
                      <h4 className="font-semibold mb-2">Faculty of Social Sciences</h4>
                      <p className="text-white/70 text-sm mb-3">
                        Focuses on psychology, social work, geography, and environmental studies.
                      </p>
                      <div className="text-white/70 text-sm">
                        <p>Schools:</p>
                        <ul className="list-disc pl-5 mt-1">
                          <li>School of Psychology</li>
                          <li>School of Health and Society</li>
                          <li>School of Geography and Sustainable Communities</li>
                        </ul>
                      </div>
                    </div>
                    <div className="bg-white/5 p-5 rounded-lg border border-white/10">
                      <h4 className="font-semibold mb-2">Graduate Research School</h4>
                      <p className="text-white/70 text-sm mb-3">
                        Oversees research higher degrees and supports research students.
                      </p>
                      <div className="text-white/70 text-sm">
                        <p>Programs:</p>
                        <ul className="list-disc pl-5 mt-1">
                          <li>Doctor of Philosophy (PhD)</li>
                          <li>Master of Research</li>
                          <li>Master of Philosophy</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="history">
              <Card className="bg-[#0d2240]/70 border-white/10 text-white">
                <CardContent className="pt-6">
                  <h3 className="text-xl font-semibold mb-6">History of UOW</h3>
                  <div className="space-y-6">
                    <div className="flex gap-6">
                      <div className="w-24 flex-shrink-0 text-center">
                        <div className="bg-blue-900/50 rounded-full h-12 w-12 flex items-center justify-center mx-auto mb-2">
                          <span className="font-bold text-white">1951</span>
                        </div>
                        <div className="h-full w-0.5 bg-white/20 mx-auto mt-2"></div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg">Foundation</h4>
                        <p className="text-white/80">
                          Established as a division of the New South Wales University of Technology (now UNSW) to train
                          engineers for the local steel industry.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-6">
                      <div className="w-24 flex-shrink-0 text-center">
                        <div className="bg-blue-900/50 rounded-full h-12 w-12 flex items-center justify-center mx-auto mb-2">
                          <span className="font-bold text-white">1975</span>
                        </div>
                        <div className="h-full w-0.5 bg-white/20 mx-auto mt-2"></div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg">Independence</h4>
                        <p className="text-white/80">
                          Gained independence as the University of Wollongong with Professor Michael Birt as the first
                          Vice-Chancellor.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-6">
                      <div className="w-24 flex-shrink-0 text-center">
                        <div className="bg-blue-900/50 rounded-full h-12 w-12 flex items-center justify-center mx-auto mb-2">
                          <span className="font-bold text-white">1982</span>
                        </div>
                        <div className="h-full w-0.5 bg-white/20 mx-auto mt-2"></div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg">Amalgamation</h4>
                        <p className="text-white/80">
                          Merged with the Wollongong Institute of Education, expanding its academic offerings to include
                          teacher education.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-6">
                      <div className="w-24 flex-shrink-0 text-center">
                        <div className="bg-blue-900/50 rounded-full h-12 w-12 flex items-center justify-center mx-auto mb-2">
                          <span className="font-bold text-white">1993</span>
                        </div>
                        <div className="h-full w-0.5 bg-white/20 mx-auto mt-2"></div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg">Expansion</h4>
                        <p className="text-white/80">
                          Established the first offshore campus in Dubai, UAE, marking the beginning of UOW's
                          international expansion.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-6">
                      <div className="w-24 flex-shrink-0 text-center">
                        <div className="bg-blue-900/50 rounded-full h-12 w-12 flex items-center justify-center mx-auto mb-2">
                          <span className="font-bold text-white">2000s</span>
                        </div>
                        <div className="h-full w-0.5 bg-white/20 mx-auto mt-2"></div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg">Global Recognition</h4>
                        <p className="text-white/80">
                          Achieved recognition as one of Australia's leading research institutions, with significant
                          growth in research output and international rankings.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-6">
                      <div className="w-24 flex-shrink-0 text-center">
                        <div className="bg-blue-900/50 rounded-full h-12 w-12 flex items-center justify-center mx-auto mb-2">
                          <span className="font-bold text-white">2010s</span>
                        </div>
                        <div className="h-full w-0.5 bg-white/20 mx-auto mt-2"></div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg">Innovation Campus</h4>
                        <p className="text-white/80">
                          Developed the Innovation Campus as a research and commercial precinct, fostering collaboration
                          between academia and industry.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-6">
                      <div className="w-24 flex-shrink-0 text-center">
                        <div className="bg-blue-900/50 rounded-full h-12 w-12 flex items-center justify-center mx-auto">
                          <span className="font-bold text-white">Today</span>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg">Global University</h4>
                        <p className="text-white/80">
                          UOW has evolved into a global university with multiple campuses and education centers across
                          Australia and internationally, recognized for excellence in teaching, research, and industry
                          engagement.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
