"use client";

import { useEffect, useState } from "react";
import { useInvestStore } from "@/store/useInvestStore";
import { Search, Trash2, ExternalLink, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

export function HistoryClient() {
  const { history, isHistoryLoading, fetchHistory, deleteAnalysis, setCurrentAnalysis } = useInvestStore();
  const router = useRouter();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const itemsPerPage = 6;

  // Fetch history on mount if it's empty
  useEffect(() => {
    if (history.length === 0) {
      fetchHistory();
    }
  }, [fetchHistory, history.length]);

  // Filter by search query
  const filteredHistory = history.filter((item) =>
    item.companyName.toLowerCase().includes(searchQuery.toLowerCase()) || 
    (item.ticker && item.ticker.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Pagination logic
  const totalPages = Math.ceil(filteredHistory.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredHistory.slice(startIndex, startIndex + itemsPerPage);

  const handleOpenReport = (report: any) => {
    setCurrentAnalysis(report);
    router.push("/dashboard");
  };

  const handleDeleteClick = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setConfirmDeleteId(id);
  };

  const handleConfirmDelete = async () => {
    if (confirmDeleteId) {
      await deleteAnalysis(confirmDeleteId);
      // Adjust pagination if deleting the last item on a page
      if (currentItems.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
      setConfirmDeleteId(null);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Search and Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input 
            placeholder="Search saved analyses..." 
            className="pl-9 bg-background"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1); // Reset to page 1 on search
            }}
          />
        </div>
        <p className="text-sm text-muted-foreground whitespace-nowrap">
          Showing {filteredHistory.length} reports
        </p>
      </div>

      {/* Loading State */}
      {isHistoryLoading && (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      )}

      {/* Empty State */}
      {!isHistoryLoading && filteredHistory.length === 0 && (
        <div className="text-center py-20 bg-muted/20 rounded-xl border border-border/50">
          <p className="text-muted-foreground">No analyses found.</p>
        </div>
      )}

      {/* Grid Layout */}
      {!isHistoryLoading && filteredHistory.length > 0 && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
              >
                <Card 
                  className="flex flex-col h-full bg-background/50 backdrop-blur-sm hover:shadow-md hover:border-primary/50 transition-all cursor-pointer group"
                  onClick={() => handleOpenReport(item)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-xl line-clamp-1">{item.companyName}</CardTitle>
                        {item.ticker && (
                          <span className="text-xs text-muted-foreground">{item.ticker}</span>
                        )}
                      </div>
                      <Badge variant={item.recommendation === "INVEST" ? "default" : "destructive"}>
                        {item.recommendation}
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="flex-1">
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-muted-foreground">Score</p>
                        <p className="font-semibold text-lg">{item.investmentScore}/100</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Date</p>
                        <p className="text-sm font-medium mt-1">
                          {new Date(item.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {item.summary}
                    </p>
                  </CardContent>
                  
                  <CardFooter className="pt-4 border-t border-border/40 flex justify-between items-center bg-muted/10 rounded-b-xl">
                    <Button variant="ghost" size="sm" className="h-8 gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      <ExternalLink className="h-4 w-4" /> Open
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-opacity ml-auto"
                      onClick={(e) => handleDeleteClick(item.id, e)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-8">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                Previous
              </Button>
              <span className="text-sm text-muted-foreground px-4">
                Page {currentPage} of {totalPages}
              </span>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}

      {/* Custom Confirm Delete Modal */}
      <ConfirmDialog
        isOpen={confirmDeleteId !== null}
        onClose={() => setConfirmDeleteId(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Analysis Report?"
        description="This action is permanent and cannot be undone. The report will be deleted from your secure investment ledger."
        confirmText="Delete"
        cancelText="Cancel"
        isDestructive={true}
      />
    </div>
  );
}
