import unittest
from types import SimpleNamespace
from unittest.mock import patch

from flask import Flask

from app.src.model.project_model import Project
from app.src.routes.project_routes import project_bp


class ProjectPinRouteTest(unittest.TestCase):
    def setUp(self):
        app = Flask(__name__)
        app.register_blueprint(project_bp, url_prefix="/projects")
        self.client = app.test_client()

    def test_pin_rejects_non_boolean_payload(self):
        res = self.client.patch("/projects/my-repo/pin", json={"is_pinned": "yes"})
        self.assertEqual(res.status_code, 400)
        self.assertIn("error", res.get_json())

    def test_pin_returns_404_when_project_missing(self):
        with patch(
            "app.src.routes.project_routes.ProjectControl.set_project_pinned",
            return_value=None,
        ):
            res = self.client.patch("/projects/unknown/pin", json={"is_pinned": True})
        self.assertEqual(res.status_code, 404)

    def test_pin_returns_200_and_updated_project(self):
        fake_project = {
            "id": "p-1",
            "folder_name": "annotaise",
            "name": "annotaise",
            "is_pinned": True,
            "has_readme": True,
        }
        with patch(
            "app.src.routes.project_routes.ProjectControl.set_project_pinned",
            return_value=fake_project,
        ) as mocked:
            res = self.client.patch("/projects/annotaise/pin", json={"is_pinned": True})

        mocked.assert_called_once_with("annotaise", True)
        self.assertEqual(res.status_code, 200)
        body = res.get_json()
        self.assertEqual(body["folder_name"], "annotaise")
        self.assertTrue(body["is_pinned"])
        self.assertEqual(body["project"]["id"], "p-1")

    def test_row_to_dict_normalizes_is_pinned_and_has_readme(self):
        fake_row = SimpleNamespace(
            is_pinned=True,
            extra={},
            to_dict=lambda: {
                "id": "p-2",
                "folder_name": "daise",
                "readme": "# D.aise",
                "is_pinned": True,
            },
        )
        result = Project._row_to_dict(fake_row)
        self.assertTrue(result["is_pinned"])
        self.assertTrue(result["has_readme"])


if __name__ == "__main__":
    unittest.main()
