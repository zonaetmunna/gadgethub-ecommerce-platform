"use client"

import type React from "react"

import { useState } from "react"
import { useUser } from "@clerk/nextjs"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/components/ui/use-toast"
import { formatDate } from "@/lib/utils"
import { Star, User } from "lucide-react"
import type { Review, User as UserType } from "@prisma/client"

interface ProductReviewsProps {
  productId: string
  reviews: (Review & { user: UserType })[]
}

interface ReviewFormData {
  rating: number
  title: string
  comment: string
}

export function ProductReviews({ productId, reviews }: ProductReviewsProps) {
  const { user, isSignedIn } = useUser()
  const { toast } = useToast()
  const queryClient = useQueryClient()
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState<ReviewFormData>({
    rating: 5,
    title: "",
    comment: "",
  })

  const submitReviewMutation = useMutation({
    mutationFn: async (data: ReviewFormData) => {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, productId }),
      })
      if (!response.ok) throw new Error("Failed to submit review")
      return response.json()
    },
    onSuccess: () => {
      toast({
        title: "Review submitted",
        description: "Thank you for your review!",
      })
      setShowForm(false)
      setFormData({ rating: 5, title: "", comment: "" })
      queryClient.invalidateQueries({ queryKey: ["product", productId] })
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit review. Please try again.",
        variant: "destructive",
      })
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    submitReviewMutation.mutate(formData)
  }

  const userHasReviewed = reviews.some((review) => review.user.clerkId === user?.id)

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-white">Customer Reviews ({reviews.length})</h2>
        {isSignedIn && !userHasReviewed && (
          <Button onClick={() => setShowForm(!showForm)} className="bg-blue-600 hover:bg-blue-700">
            Write a Review
          </Button>
        )}
      </div>

      {/* Review Form */}
      {showForm && (
        <div className="bg-neutral-900 rounded-lg p-6 mb-8 border border-neutral-800">
          <h3 className="text-lg font-semibold text-white mb-4">Write Your Review</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label className="text-white">Rating</Label>
              <div className="flex items-center gap-1 mt-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setFormData({ ...formData, rating: i + 1 })}
                    className="p-1"
                  >
                    <Star
                      className={`h-6 w-6 ${i < formData.rating ? "text-yellow-400 fill-current" : "text-neutral-600"}`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="title" className="text-white">
                Review Title
              </Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="bg-neutral-800 border-neutral-700 text-white mt-2"
                placeholder="Summarize your review"
                required
              />
            </div>

            <div>
              <Label htmlFor="comment" className="text-white">
                Your Review
              </Label>
              <Textarea
                id="comment"
                value={formData.comment}
                onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                className="bg-neutral-800 border-neutral-700 text-white mt-2"
                placeholder="Share your experience with this product"
                rows={4}
                required
              />
            </div>

            <div className="flex gap-4">
              <Button type="submit" disabled={submitReviewMutation.isPending} className="bg-blue-600 hover:bg-blue-700">
                {submitReviewMutation.isPending ? "Submitting..." : "Submit Review"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowForm(false)}
                className="border-neutral-700 text-white hover:bg-neutral-800"
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-6">
        {reviews.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-neutral-400">No reviews yet. Be the first to review this product!</p>
          </div>
        ) : (
          reviews.map((review) => (
            <div key={review.id} className="bg-neutral-900 rounded-lg p-6 border border-neutral-800">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    {review.user.imageUrl ? (
                      <img
                        src={review.user.imageUrl || "/placeholder.svg"}
                        alt={review.user.firstName || "User"}
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      <User className="h-5 w-5 text-white" />
                    )}
                  </div>
                  <div>
                    <p className="text-white font-medium">
                      {review.user.firstName} {review.user.lastName}
                    </p>
                    <p className="text-neutral-400 text-sm">{formatDate(review.createdAt)}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < review.rating ? "text-yellow-400 fill-current" : "text-neutral-600"}`}
                    />
                  ))}
                </div>
              </div>

              {review.title && <h4 className="text-white font-semibold mb-2">{review.title}</h4>}

              {review.comment && <p className="text-neutral-300 leading-relaxed">{review.comment}</p>}

              {review.isVerified && (
                <div className="mt-3">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-600/20 text-green-400">
                    Verified Purchase
                  </span>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
