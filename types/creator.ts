export interface CreatorProfile {
  id: string;
  name: string;
  email: string;
  profileImage: string | null;
  bio: string | null;
  creatorDescription: string | null;
  displayName: string | null;
  website: string | null;
  youtube: string | null;
  linkedin: string | null;
  instagram: string | null;
  publishedCoursesCount: number;
  totalStudents?: number;
  rating?: number;
}
