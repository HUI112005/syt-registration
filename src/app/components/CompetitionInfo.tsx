import { Trophy, FileText, Palette, Users, Video } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

export function CompetitionInfo() {
  return (
    <div className="w-full max-w-6xl space-y-6 mb-8">
      {/* Header with both competition posters */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl">Sarawak Youth Talent 2025</h1>
        <p className="text-lg text-gray-600">
          Two competition categories to showcase your talent!
        </p>
      </div>

      {/* Display both posters */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <img 
            src="/poster-design.png"
            alt="Poster Design Competition"
            className="w-full h-auto rounded-lg shadow-lg"
          />
          <p className="text-center text-sm text-gray-600">Poster Design Category</p>
        </div>
        <div className="space-y-2">
          <img 
            src="/tiktok-video.png"
            alt="TikTok Video Competition"
            className="w-full h-auto rounded-lg shadow-lg"
          />
          <p className="text-center text-sm text-gray-600">1-Minute TikTok Video Category</p>
        </div>
      </div>

      {/* Competition Info Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Palette className="h-5 w-5 text-blue-500" />
              <CardTitle className="text-lg">Competition Categories</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="text-sm space-y-1 text-gray-600">
              <li>• Poster Design (Hand drawn & e-poster)</li>
              <li>• 1-Minute TikTok Video</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-green-500" />
              <CardTitle className="text-lg">Eligibility</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              Open to all high school students in Sarawak
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Ages 13-17 years old
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-yellow-500" />
              <CardTitle className="text-lg">Theme</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              <strong>Responsible Tourism & Sustainable Transformation</strong>
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Poster Design Requirements */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-purple-500" />
            <CardTitle>Poster Design Requirements</CardTitle>
          </div>
          <CardDescription>
            Please read the submission requirements carefully
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>• <strong>Content:</strong> Must relate to the theme of SYT 2025</li>
            <li>• <strong>Format:</strong> Hand drawn or e-poster with A4/A3 paper</li>
            <li>• <strong>Tools:</strong> Pencil, crayon, pastel, watercolour, poster color</li>
            <li>• <strong>Language:</strong> English (except specific terms)</li>
            <li>• <strong>Message:</strong> Must clearly show the theme</li>
            <li>• <strong>File Type:</strong> PDF/JPEG/PNG</li>
            <li>• <strong>File Size:</strong> Max 10MB</li>
            <li>• <strong>Review:</strong> Content will be reviewed before evaluation</li>
          </ul>
        </CardContent>
      </Card>

      {/* TikTok Video Requirements */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Video className="h-5 w-5 text-red-500" />
            <CardTitle>1-Minute TikTok Video Requirements</CardTitle>
          </div>
          <CardDescription>
            Please read the submission requirements carefully
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>• <strong>Content:</strong> Must relate to the theme of SYT 2025</li>
            <li>• <strong>Duration:</strong> Video must not exceed 1 minute</li>
            <li>• <strong>Language:</strong> English narration; BM/Mandarin allowed with English subtitles</li>
            <li>• <strong>Message:</strong> Must clearly show the theme</li>
            <li>• <strong>Quality:</strong> MP4, at least 1080x1920 px</li>
            <li>• <strong>File Type:</strong> MP4</li>
            <li>• <strong>File Size:</strong> Max 100MB</li>
            <li>• <strong>TikTok Link:</strong> Public link accepted</li>
            <li>• <strong>Review:</strong> Content will be reviewed before evaluation</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
