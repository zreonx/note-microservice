import { createServiceError } from "../../../shared/utils";
import axios from "axios";

export interface TagValidationResponse {
  validTags: Array<{
    id: string;
    name: string;
    color?: string;
    userId: string;
    createdAt: Date;
  }>;
  invalidTagsIds: string[];
}

export class TagsServiceClient {
  private baseUrl: string;

  constructor() {
    this.baseUrl = process.env.TAGS_SERVICE_URL || "http://localhost:3004";
  }

  async validateTags(
    tagIds: string[],
    authToken: string
  ): Promise<TagValidationResponse> {
    try {
      const response = await axios.post(
        `${this.baseUrl}/tags/validate`,
        {
          tagIds,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${authToken}`,
          },
        }
      );

      if (!response.data.success) {
        throw createServiceError("Tag validation failed", 400);
      }

      return response.data.data;
    } catch (error) {
      if (error.response) {
        // tags service returned an error
        const statusCode = error.response?.status || 500;
        const message = error.response?.data?.error || "Tag validation failed";
        throw createServiceError(message, statusCode);
      } else if (error.request) {
        throw createServiceError("Tags service is not reachable", 503);
      } else {
        throw createServiceError("Unexpected error occured", 500);
      }
    }
  }

  async getTagsByIds(
    tags: string[],
    authToken: string
  ): Promise<
    Array<{
      id: string;
      name: string;
      color?: string;
      userId: string;
      createdAt: Date;
    }>
  > {
    const validation = await this.validateTags(tags, authToken);

    if (validation.invalidTagsIds.length > 0) {
      throw createServiceError("Invalid tag ids", 400);
    }

    return validation.validTags;
  }
}
