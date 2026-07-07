import { NextRequest } from "next/server";
import { deleteAnalysis } from "@/services/history-service";
import { successResponse, errorResponse } from "@/lib/api-response";

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    if (!id) {
      return errorResponse("ID is required", 400);
    }

    await deleteAnalysis(id);
    
    return successResponse({ deletedId: id });
  } catch (error) {
    console.error(`[DELETE /api/history/${await params.then(p => p.id)} Error]:`, error);
    return errorResponse("Failed to delete analysis. It may not exist.", 500);
  }
}
