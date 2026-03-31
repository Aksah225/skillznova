const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// Helper to get auth token from localStorage
function getAuthToken() {
  if (typeof window !== "undefined") {
    return localStorage.getItem("auth_token");
  }
  return null;
}

// Helper function for API calls with auth
async function apiCall(endpoint: string, options: RequestInit = {}) {
  const token = getAuthToken();
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(options.headers || {})
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
    cache: "no-store"
  });

  if (!response.ok) {
    if (response.status === 401) {
      // Unauthorized - clear token
      if (typeof window !== "undefined") {
        localStorage.removeItem("auth_token");
      }
    }
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

// Internships API
export async function getInternships() {
  return apiCall("/internships");
}

export async function getInternship(slug: string) {
  return apiCall(`/internships/${slug}`);
}

// Courses API
export async function getCourses() {
  return apiCall("/courses");
}

export async function getCourse(slug: string) {
  return apiCall(`/courses/${slug}`);
}

export async function enrollCourse(courseId: string) {
  return apiCall(`/courses/${courseId}/enroll`, {
    method: "POST"
  });
}

// Auth API
export async function registerUser(name: string, email: string, password: string) {
  const data = await apiCall("/auth/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password })
  });
  if (data.token) {
    if (typeof window !== "undefined") {
      localStorage.setItem("auth_token", data.token);
    }
  }
  return data;
}

export async function loginUser(email: string, password: string) {
  const data = await apiCall("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password })
  });
  if (data.token) {
    if (typeof window !== "undefined") {
      localStorage.setItem("auth_token", data.token);
    }
  }
  return data;
}

export async function getProfile() {
  return apiCall("/auth/profile");
}

export async function logoutUser() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("auth_token");
  }
  return { message: "Logged out successfully" };
}

// Applications API
export interface ApplicationData {
  internshipId: string;
  internshipTitle: string;
  name: string;
  email: string;
  college: string;
  semester: string;
  contactNumber: string;
}

export async function submitApplication(applicationData: ApplicationData) {
  return apiCall("/applications/submit", {
    method: "POST",
    body: JSON.stringify(applicationData)
  });
}

export async function getApplicationsByEmail(email: string) {
  return apiCall(`/applications/email/${email}`);
}

export async function getAllApplications() {
  return apiCall("/applications");
}

// Dummy lesson content for courses
export async function getLessonContent(course: string, topic: string) {
  return {
    title: topic,
    content: `Lesson for ${topic} in ${course}`
  };
}