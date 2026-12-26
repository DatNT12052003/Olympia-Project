import { SystemPermission } from '@olympia/shared';
import type { RouteObject } from 'react-router';
import {
  RedirectAdminOnly,
  RedirectIfAuthenticated,
  RequireAuth,
} from '../features/auth/RequireAuth';
import { ThemeRoot } from '../features/theme/ThemeDecor';
import { AccountPage } from '../pages/AccountPage';
import { AdminOrganizationsPage } from '../pages/admin/AdminOrganizationsPage';
import { AdminUsersPage } from '../pages/admin/AdminUsersPage';
import { ForgotPasswordPage } from '../pages/auth/ForgotPasswordPage';
import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { ResetPasswordPage } from '../pages/auth/ResetPasswordPage';
import { VerifyEmailPage } from '../pages/auth/VerifyEmailPage';
import { ComingSoonPage } from '../pages/ComingSoonPage';
import { HomePage } from '../pages/HomePage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { RouteErrorPage } from '../pages/RouteErrorPage';
import { ModerationPage } from '../pages/admin/ModerationPage';
import { PublicSetPage } from '../pages/question-bank/PublicSetPage';
import { QuestionBankPage } from '../pages/question-bank/QuestionBankPage';
import { QuestionEditorPage } from '../pages/question-bank/QuestionEditorPage';
import { QuestionImportPage } from '../pages/question-bank/QuestionImportPage';
import { QuestionSetPage } from '../pages/question-bank/QuestionSetPage';
import { HostRoomsPage } from '../pages/rooms/HostRoomsPage';
import { JoinRoomPage } from '../pages/rooms/JoinRoomPage';
import { RoomFormPage } from '../pages/rooms/RoomFormPage';
import { RoomPage } from '../pages/rooms/RoomPage';
import { ScriptBuilderPage } from '../pages/scripts/ScriptBuilderPage';
import { ScriptsPage } from '../pages/scripts/ScriptsPage';
import { MatchHistoryPage } from '../pages/results/MatchHistoryPage';
import { MatchResultPage } from '../pages/results/MatchResultPage';
import { KeepAccountPage } from '../pages/auth/KeepAccountPage';
import { AdminSettingsPage } from '../pages/admin/AdminSettingsPage';
import { AdminRoomsPage } from '../pages/admin/AdminRoomsPage';
import { AuditLogPage } from '../pages/admin/AuditLogPage';
import { ReportsPage } from '../pages/admin/ReportsPage';
import { AppLayout } from './AppLayout';

/**
 * Mọi trang trừ màn phòng thi nằm trong AppLayout để dùng chung một header và menu (DL-060).
 */
export const routes: RouteObject[] = [
  {
    element: <ThemeRoot />,
    errorElement: <RouteErrorPage />,
    children: [
      { path: 'phong/:roomId', element: <RoomPage /> },
      {
        element: <AppLayout bare sidebar={false} />,
        children: [
          {
            element: <RedirectIfAuthenticated />,
            children: [{ path: 'dang-nhap', element: <LoginPage /> }],
          },
          {
            element: <RedirectIfAuthenticated to="/tai-khoan" />,
            children: [{ path: 'dang-ky', element: <RegisterPage /> }],
          },
          { path: 'quen-mat-khau', element: <ForgotPasswordPage /> },
          { path: 'dat-lai-mat-khau', element: <ResetPasswordPage /> },
          { path: 'xac-minh-email', element: <VerifyEmailPage /> },
          { path: 'giu-tai-khoan', element: <KeepAccountPage /> },
        ],
      },
      {
        element: <AppLayout bare />,
        children: [
          { path: 'tran/:matchId', element: <MatchResultPage /> },
          { path: 'vao-phong', element: <JoinRoomPage /> },
          { path: 'vao-phong/:code', element: <JoinRoomPage /> },
        ],
      },
      {
        element: <AppLayout />,
        children: [
          {
            element: <RedirectAdminOnly />,
            children: [
              { index: true, element: <HomePage /> },
              {
                element: <RequireAuth />,
                children: [{ path: 'lich-su', element: <MatchHistoryPage /> }],
              },
              {
                element: <RequireAuth permission={SystemPermission.CreateRooms} />,
                children: [
                  { path: 'phong-thi', element: <HostRoomsPage /> },
                  { path: 'phong-thi/tao', element: <RoomFormPage /> },
                  { path: 'phong-thi/:roomId/sua', element: <RoomFormPage /> },
                  { path: 'kich-ban', element: <ScriptsPage /> },
                  { path: 'kich-ban/moi', element: <ScriptBuilderPage /> },
                  { path: 'kich-ban/:scriptId', element: <ScriptBuilderPage /> },
                ],
              },
              {
                path: 'ngan-hang',
                element: <RequireAuth permission={SystemPermission.ManageOwnQuestions} />,
                children: [
                  { index: true, element: <QuestionBankPage /> },
                  { path: 'nhap', element: <QuestionImportPage /> },
                  { path: 'cau-hoi/moi', element: <QuestionEditorPage /> },
                  { path: 'cau-hoi/:questionId', element: <QuestionEditorPage /> },
                  { path: 'bo-de/:setId', element: <QuestionSetPage /> },
                  { path: 'bo-public/:versionId', element: <PublicSetPage /> },
                ],
              },
            ],
          },
          {
            element: <RequireAuth />,
            children: [{ path: 'tai-khoan', element: <AccountPage /> }],
          },
          {
            path: 'quan-tri',
            element: <RequireAuth permission={SystemPermission.ManageUsers} />,
            children: [
              { index: true, element: <AdminUsersPage /> },
              { path: 'to-chuc', element: <AdminOrganizationsPage /> },
              { path: 'duyet-noi-dung', element: <ModerationPage /> },
              { path: 'bao-cao', element: <ReportsPage /> },
              { path: 'phong', element: <AdminRoomsPage /> },
              {
                element: <RequireAuth permission={SystemPermission.ConfigureSystem} />,
                children: [
                  { path: 'cau-hinh', element: <AdminSettingsPage /> },
                  { path: 'nhat-ky', element: <AuditLogPage /> },
                ],
              },
            ],
          },
          {
            path: 'dieu-khoan',
            element: (
              <ComingSoonPage
                title="Điều khoản sử dụng"
                description="Nội dung điều khoản sử dụng đang được soạn thảo."
              />
            ),
          },
          {
            path: 'chinh-sach-quyen-rieng-tu',
            element: (
              <ComingSoonPage
                title="Chính sách quyền riêng tư"
                description="Nội dung chính sách quyền riêng tư đang được soạn thảo và rà soát pháp lý."
              />
            ),
          },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
];
