'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Progress } from '@/components/ui/progress'
import { Plus, Users, Vote, Clock, CheckCircle, XCircle } from 'lucide-react'

interface GovernanceProposal {
  id: string
  title: string
  description: string
  status: string
  votesFor: number
  votesAgainst: number
  createdAt: string
  votes: {
    id: string
    vote: string
    votingPower: number
    user: {
      name?: string
    }
  }[]
}

export default function GovernancePage() {
  const [proposals, setProposals] = useState<GovernanceProposal[]>([])
  const [loading, setLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newProposal, setNewProposal] = useState({
    title: '',
    description: ''
  })

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Mock data for demonstration
        const mockProposals: GovernanceProposal[] = [
          {
            id: '1',
            title: 'افزایش APY برای استخر RET',
            description: 'پیشنهاد برای افزایش APY استخر توکن املاک از 15.5% به 18.0% جهت جذب بیشتر تأمین‌کنندگان نقدینگی',
            status: 'active',
            votesFor: 1250,
            votesAgainst: 350,
            createdAt: '2024-01-15',
            votes: [
              {
                id: '1',
                vote: 'for',
                votingPower: 100,
                user: { name: 'User 1' }
              },
              {
                id: '2',
                vote: 'against',
                votingPower: 50,
                user: { name: 'User 2' }
              }
            ]
          },
          {
            id: '2',
            title: 'اضافه کردن دارایی جدید: NFT Index',
            description: 'پیشنهاد برای اضافه کردن شاخص NFT به عنوان دارایی جدید در پلتفرم',
            status: 'passed',
            votesFor: 2100,
            votesAgainst: 450,
            createdAt: '2024-01-10',
            votes: []
          },
          {
            id: '3',
            title: 'کاهش کارمزد تراکنش‌ها',
            description: 'پیشنهاد برای کاهش کارمزد تراکنش‌ها از 0.3% به 0.25%',
            status: 'rejected',
            votesFor: 800,
            votesAgainst: 1200,
            createdAt: '2024-01-05',
            votes: []
          }
        ]

        setProposals(mockProposals)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching proposals:', error)
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleSubmitProposal = async () => {
    if (!newProposal.title || !newProposal.description) return

    try {
      const proposal: GovernanceProposal = {
        id: Date.now().toString(),
        title: newProposal.title,
        description: newProposal.description,
        status: 'active',
        votesFor: 0,
        votesAgainst: 0,
        createdAt: new Date().toISOString(),
        votes: []
      }

      setProposals([proposal, ...proposals])
      setIsDialogOpen(false)
      setNewProposal({ title: '', description: '' })
    } catch (error) {
      console.error('Error creating proposal:', error)
    }
  }

  const handleVote = async (proposalId: string, vote: 'for' | 'against') => {
    try {
      setProposals(proposals.map(proposal => {
        if (proposal.id === proposalId) {
          const votingPower = 100 // Mock voting power
          return {
            ...proposal,
            votesFor: vote === 'for' ? proposal.votesFor + votingPower : proposal.votesFor,
            votesAgainst: vote === 'against' ? proposal.votesAgainst + votingPower : proposal.votesAgainst,
            votes: [
              ...proposal.votes,
              {
                id: Date.now().toString(),
                vote,
                votingPower,
                user: { name: 'Current User' }
              }
            ]
          }
        }
        return proposal
      }))
    } catch (error) {
      console.error('Error voting:', error)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-blue-100 text-blue-800'
      case 'passed':
        return 'bg-green-100 text-green-800'
      case 'rejected':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active':
        return 'فعال'
      case 'passed':
        return 'تصویب شده'
      case 'rejected':
        return 'رد شده'
      default:
        return status
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'passed':
        return <CheckCircle className="h-4 w-4" />
      case 'rejected':
        return <XCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    )
  }

  const totalVotes = proposals.reduce((sum, proposal) => sum + proposal.votesFor + proposal.votesAgainst, 0)
  const activeProposals = proposals.filter(p => p.status === 'active').length
  const passedProposals = proposals.filter(p => p.status === 'passed').length

  return (
    <div className="container mx-auto p-4 max-w-7xl">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">حاکمیت غیرمتمرکز</h1>
          <p className="text-muted-foreground">در تصمیمات پلتفرم مشارکت کنید</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              پیشنهاد جدید
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>پیشنهاد جدید</DialogTitle>
              <DialogDescription>
                پیشنهاد خود را برای بهبود پلتفرم ارسال کنید
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">عنوان پیشنهاد</Label>
                <Input
                  id="title"
                  value={newProposal.title}
                  onChange={(e) => setNewProposal(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="عنوان پیشنهاد را وارد کنید"
                />
              </div>
              <div>
                <Label htmlFor="description">توضیحات</Label>
                <Textarea
                  id="description"
                  value={newProposal.description}
                  onChange={(e) => setNewProposal(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="توضیحات کامل پیشنهاد را وارد کنید"
                  rows={4}
                />
              </div>
              <Button onClick={handleSubmitProposal} className="w-full">
                ارسال پیشنهاد
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">کل رأی‌ها</CardTitle>
            <Vote className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatNumber(totalVotes)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">پیشنهادات فعال</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeProposals}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">پیشنهادات تصویب شده</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{passedProposals}</div>
          </CardContent>
        </Card>
      </div>

      {/* Voting Power */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            قدرت رأی شما
          </CardTitle>
          <CardDescription>
            قدرت رأی شما بر اساس تعداد توکن‌های حاکمیتی شما محاسبه می‌شود
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm">توکن‌های حاکمیتی شما</span>
              <span className="text-sm font-medium">1,250 GOV</span>
            </div>
            <Progress value={45} className="h-2" />
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm">قدرت رأی</span>
              <span className="text-sm font-medium">0.45%</span>
            </div>
            <Progress value={30} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Proposals List */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">پیشنهادات</h2>
        {proposals.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Vote className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">هنوز پیشنهادی وجود ندارد</h3>
              <p className="text-muted-foreground mb-4">اولین پیشنهاد را ایجاد کنید</p>
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    ایجاد پیشنهاد
                  </Button>
                </DialogTrigger>
              </Dialog>
            </CardContent>
          </Card>
        ) : (
          proposals.map((proposal) => {
            const totalVotes = proposal.votesFor + proposal.votesAgainst
            const forPercentage = totalVotes > 0 ? (proposal.votesFor / totalVotes) * 100 : 0
            const againstPercentage = totalVotes > 0 ? (proposal.votesAgainst / totalVotes) * 100 : 0

            return (
              <Card key={proposal.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {proposal.title}
                        <Badge className={getStatusColor(proposal.status)}>
                          {getStatusIcon(proposal.status)}
                          <span className="mr-1">{getStatusText(proposal.status)}</span>
                        </Badge>
                      </CardTitle>
                      <CardDescription>
                        ایجاد شده در {new Date(proposal.createdAt).toLocaleDateString('fa-IR')}
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold">
                        {formatNumber(proposal.votesFor)} موافق / {formatNumber(proposal.votesAgainst)} مخالف
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">{proposal.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-green-600">موافق ({forPercentage.toFixed(1)}%)</span>
                      <span className="text-sm font-medium">{formatNumber(proposal.votesFor)}</span>
                    </div>
                    <Progress value={forPercentage} className="h-2" />
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-red-600">مخالف ({againstPercentage.toFixed(1)}%)</span>
                      <span className="text-sm font-medium">{formatNumber(proposal.votesAgainst)}</span>
                    </div>
                    <Progress value={againstPercentage} className="h-2" />
                  </div>

                  {proposal.status === 'active' && (
                    <div className="flex gap-2">
                      <Button 
                        onClick={() => handleVote(proposal.id, 'for')}
                        className="flex-1"
                        variant="outline"
                      >
                        رأی موافق
                      </Button>
                      <Button 
                        onClick={() => handleVote(proposal.id, 'against')}
                        className="flex-1"
                        variant="outline"
                      >
                        رأی مخالف
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })
        )}
      </div>
    </div>
  )
}